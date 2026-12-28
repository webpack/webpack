/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const {
	isExportInlined,
	isInlineEnabled,
	isInlineExportsEnabled,
	isInlinedUsedName
} = require("../../optimize/InlineExports");
const {
	getDependencyUsedByExportsCondition
} = require("../../optimize/InnerGraph");
const InitFragment = require("../../template/InitFragment");
const Template = require("../../template/Template");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const {
	expandShorthandProperty,
	propertyAccess
} = require("../../util/property");
const { ImportPhaseUtils } = require("../core/ImportPhase");
const { getTrimmedIdsAndRange } = require("../helpers/chainedImports");
const {
	callsReceiverFree,
	shouldReferenceCallReceiver
} = require("../helpers/referencedExports");
const traverseDestructuringAssignmentProperties = require("../helpers/traverseDestructuringAssignmentProperties");
const ESMImportDependency = require("./ESMImportDependency");
const ESMImportGuard = require("./ESMImportGuard");

const getInsertedNames = memoize(() =>
	require("../../javascript/insertedNames")
);

/** @import { ReplaceSource } from "webpack-sources" */
/** @import { GetConditionFn, ReferencedExports, UpdateHashContext, DependencyKinds } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import Module, { ExportsType } from "../../module/Module.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import Hash from "../../util/Hash.js" */
/**
 * @import ModuleGraphConnection, {
 * 	ConnectionState
 * } from "../../graph/ModuleGraphConnection.js"
 */
/** @import WebpackError from "../../errors/WebpackError.js" */
/**
 * @import {
 * 	DestructuringAssignmentProperties,
 * 	ImportAttributes,
 * 	Range
 * } from "../../javascript/JavascriptParser.js"
 */
/** @import { UsedByExports } from "../../optimize/InnerGraph.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../../serialization/ObjectMiddleware.js"
 */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { IdRanges } from "../helpers/chainedImports.js" */
/** @import { ExportPresenceMode } from "./ESMImportDependency.js" */
/** @typedef {ESMImportDependency.Ids} Ids */
/** @import { ImportPhaseType } from "../core/ImportPhase.js" */
/** @import { DependencyGuard } from "./ESMImportGuard.js" */
/** @import { ComplexSerializableType } from "../../serialization/types.js" */
/**
 * @import {
 * 	JavascriptModuleBuildInfo,
 * 	JavascriptModuleBuildMeta
 * } from "../../javascript/JavascriptModule.js"
 */

/** @type {symbol} */
const idsSymbol = Symbol("ESMImportSpecifierDependency.ids");

const { ExportPresenceModes } = ESMImportDependency;

/**
 * Whether the export the ids name lives on a module namespace object, which
 * rejects a write, rather than on an ordinary object an export holds.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the imported module
 * @param {Ids} ids the export and the members read on it
 * @returns {boolean} true when every id but the last names a namespace
 */
const isNamespaceBinding = (moduleGraph, module, ids) => {
	for (let i = 0; i < ids.length - 1; i++) {
		const target = moduleGraph
			.getExportsInfo(module)
			.getReadOnlyExportInfo(ids[i])
			.getTarget(moduleGraph);
		// a target with no export is a whole module, re-exported as a namespace
		if (target === undefined || target.export !== undefined) return false;
		module = target.module;
	}
	return true;
};

/**
 * One condition closure per module graph and variant rather than per dependency.
 * The dependency the condition was built for is always the one on the connection
 * it is called with, since `ModuleGraph#setResolvedModule` is the only caller of
 * `getCondition` and pairs the two. Indexed by
 * `(usedByExports ? 1 : 0) | (inlineEnabled ? 2 : 0)`.
 * @type {WeakMap<ModuleGraph, (GetConditionFn | undefined)[]>}
 */
const conditionsByModuleGraph = new WeakMap();

/**
 * @param {ModuleGraph} moduleGraph module graph
 * @param {GetConditionFn | null} usedByExportsCondition export usage condition
 * @param {boolean} inlineEnabled whether exports can be inlined
 * @returns {GetConditionFn} a condition shared by connections of this variant
 */
const createCondition =
	(moduleGraph, usedByExportsCondition, inlineEnabled) =>
	(connection, runtime) => {
		const dep = /** @type {ESMImportSpecifierDependency} */ (
			connection.dependency
		);
		if (usedByExportsCondition !== null) {
			const result = usedByExportsCondition(connection, runtime);
			if (result === false) return false;
		}
		/** @type {ConnectionState} */
		let state = true;
		// Avoid looking up ids when the target has no inlined exports.
		if (inlineEnabled && isInlineEnabled(connection.module)) {
			const ids = dep.getIds(moduleGraph);
			if (
				ids.length > 0 &&
				isExportInlined(moduleGraph, connection.module, ids, runtime)
			) {
				// An inlined value reads nothing, but a skipped barrel may leave this
				// connection the only one running the target's side effects.
				state = connection.module.getSideEffectsConnectionState(moduleGraph);
				if (state === false) return false;
			}
		}
		const guards = dep.branchGuards;
		return guards === undefined ||
			!ESMImportGuard.isDeadByGuards(guards, moduleGraph, runtime)
			? state
			: false;
	};

class ESMImportSpecifierDependency extends ESMImportDependency {
	/**
	 * Creates an instance of ESMImportSpecifierDependency.
	 * @param {string} request request
	 * @param {number} sourceOrder source order
	 * @param {Ids} ids ids
	 * @param {string} name name
	 * @param {Range} range range
	 * @param {ExportPresenceMode} exportPresenceMode export presence mode
	 * @param {ImportPhaseType} phase import phase
	 * @param {ImportAttributes | undefined} attributes import attributes
	 * @param {IdRanges | undefined} idRanges ranges for members of ids; the two arrays are right-aligned
	 */
	constructor(
		request,
		sourceOrder,
		ids,
		name,
		range,
		exportPresenceMode,
		phase,
		attributes,
		idRanges // TODO in the next major release: make this non-optional. It must always be set to properly trim ids.
	) {
		super(request, sourceOrder, phase, attributes);
		/** @type {Ids} */
		this.ids = ids;
		/** @type {string} */
		this.name = name;
		this.range = range;
		/** @type {IdRanges | undefined} */
		this.idRanges = idRanges;
		/** @type {ExportPresenceMode} */
		this.exportPresenceMode = exportPresenceMode;
		/** @type {undefined | boolean} */
		this.namespaceObjectAsContext = false;
		/** @type {undefined | boolean} */
		this.call = undefined;
		/** @type {undefined | boolean} */
		this.directImport = undefined;
		/** @type {undefined | boolean | string} */
		this.shorthand = undefined;
		/** @type {undefined | boolean} */
		this.asiSafe = undefined;
		/** @type {UsedByExports | undefined} */
		this.usedByExports = undefined;
		/** @type {DestructuringAssignmentProperties | undefined} */
		this.referencedPropertiesInDestructuring = undefined;
		/** @type {DependencyGuard[] | undefined} */
		this.branchGuards = undefined;
		/** @type {undefined | boolean} this reference is an assignment target */
		this.assignment = undefined;
	}

	// TODO in the next major release: remove
	/**
	 * Returns id.
	 * @deprecated
	 */
	get id() {
		throw new Error("id was renamed to ids and type changed to string[]");
	}

	// TODO in the next major release: remove
	/**
	 * Returns id.
	 * @deprecated
	 */
	getId() {
		throw new Error("id was renamed to ids and type changed to string[]");
	}

	// TODO in the next major release: remove
	/**
	 * Updates id.
	 * @deprecated
	 */
	setId() {
		throw new Error("id was renamed to ids and type changed to string[]");
	}

	get type() {
		return "harmony import specifier";
	}

	/**
	 * Returns the export name this dependency requests from its target module (lazy barrel optimization).
	 * @returns {string | true | null} export name, true for all exports, null for none
	 */
	get forwardId() {
		// SideEffectsFlagPlugin keeps a call with the namespace as `this` on the
		// barrel, so the barrel runs whole
		if (this.ids.length === 0 || this.namespaceObjectAsContext) return true;
		return this.ids[0];
	}

	/**
	 * Returns the imported ids.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {Ids} the imported ids
	 */
	getIds(moduleGraph) {
		const meta = moduleGraph.getMetaIfExisting(this);
		if (meta === undefined) return this.ids;
		const ids = meta[idsSymbol];
		return ids !== undefined ? ids : this.ids;
	}

	/**
	 * Updates ids using the provided module graph.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {Ids} ids the imported ids
	 * @returns {void}
	 */
	setIds(moduleGraph, ids) {
		moduleGraph.getMeta(this)[idsSymbol] = ids;
	}

	/**
	 * Returns function to determine if the connection is active.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {null | false | GetConditionFn} function to determine if the connection is active
	 */
	getCondition(moduleGraph) {
		const usedByExportsCondition = getDependencyUsedByExportsCondition(
			this,
			moduleGraph
		);
		if (usedByExportsCondition === false) return false;
		const inlineEnabled = isInlineExportsEnabled(moduleGraph);
		// Keep the connection unconditional (fast path) when nothing can deactivate it
		if (
			usedByExportsCondition === null &&
			this.branchGuards === undefined &&
			!inlineEnabled
		) {
			return null;
		}
		// Everything the condition still needs is either per module graph or on
		// the connection it is called with, so one closure per variant serves the
		// whole graph instead of one per dependency.
		const slot =
			(usedByExportsCondition === null ? 0 : 1) | (inlineEnabled ? 2 : 0);
		let variants = conditionsByModuleGraph.get(moduleGraph);
		if (variants === undefined) {
			variants = [undefined, undefined, undefined, undefined];
			conditionsByModuleGraph.set(moduleGraph, variants);
		}
		const cached = variants[slot];
		if (cached !== undefined) return cached;
		const condition = createCondition(
			moduleGraph,
			usedByExportsCondition,
			inlineEnabled
		);
		variants[slot] = condition;
		return condition;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		// the base template renders this import too, so its inputs count here
		super.updateHash(hash, context);
		const { chunkGraph, runtime } = context;
		const moduleGraph = chunkGraph.moduleGraph;
		// A call prints bare where the export ignores its receiver.
		if (this.call && !this.directImport) {
			const imported = moduleGraph.getModule(this);
			const ids = this.getIds(moduleGraph);
			if (
				imported &&
				ids.length === 1 &&
				callsReceiverFree(moduleGraph, imported, ids[0])
			) {
				hash.update("receiver-free");
			}
		}
		if (!isInlineExportsEnabled(moduleGraph)) return;
		const module = moduleGraph.getModule(this);
		if (!module || !isInlineEnabled(module)) return;
		const ids = this.getIds(moduleGraph);
		if (ids.length === 0) return;
		const exportsInfo = moduleGraph.getExportsInfo(module);
		if (!exportsInfo.hasInlinedUsedName(ids, runtime)) return;
		const usedName = exportsInfo.getUsedName(ids, runtime);
		if (isInlinedUsedName(usedName)) {
			usedName.updateHash(hash);
		}
	}

	/**
	 * Gets module evaluation side effects state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this dependency connects the module to referencing modules
	 */
	getModuleEvaluationSideEffectsState(moduleGraph) {
		return false;
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		let ids = this.getIds(moduleGraph);
		if (ids.length === 0 && !this.referencedPropertiesInDestructuring) {
			// The whole namespace object is used as a value (no destructuring): it
			// can be rendered as a decoupled namespace object, keeping the module's
			// exports mangleable. Deferred imports keep their special namespace.
			return ImportPhaseUtils.isDefer(this.phase)
				? Dependency.EXPORTS_OBJECT_REFERENCED
				: Dependency.EXPORTS_OBJECT_REFERENCED_MANGLEABLE;
		}
		const selfModule = /** @type {Module} */ (
			moduleGraph.getParentModule(this)
		);
		const importedModule = /** @type {Module} */ (moduleGraph.getModule(this));
		const exportsType = importedModule.getExportsType(
			moduleGraph,
			/** @type {JavascriptModuleBuildMeta} */ (selfModule.buildMeta)
				.strictHarmonyModule
		);
		if (ids.length === 0) {
			return this._getReferencedExportsInNamespaceDestructuring(exportsType);
		}
		if (ids[0] === "default") {
			switch (exportsType) {
				case "default-only":
				case "default-with-named":
					if (ids.length === 1) {
						return this._getReferencedExportsInDestructuring();
					}
					ids = ids.slice(1);
					break;
				case "dynamic":
					return Dependency.EXPORTS_OBJECT_REFERENCED;
			}
		}
		if (
			this.call &&
			!this.directImport &&
			(this.namespaceObjectAsContext ||
				ids.length > 1 ||
				shouldReferenceCallReceiver(
					ids,
					exportsType,
					moduleGraph,
					importedModule
				))
		) {
			if (ids.length === 1) return Dependency.EXPORTS_OBJECT_REFERENCED;
			ids = ids.slice(0, -1);
		}

		return this._getReferencedExportsInDestructuring(ids);
	}

	/**
	 * Get referenced exports in destructuring.
	 * @param {Ids=} ids ids
	 * @returns {ReferencedExports} referenced exports
	 */
	_getReferencedExportsInDestructuring(ids) {
		if (this.referencedPropertiesInDestructuring) {
			/** @type {ReferencedExports} */
			const refs = [];
			traverseDestructuringAssignmentProperties(
				this.referencedPropertiesInDestructuring,
				(stack) => {
					const idsInDestructuring = stack.map((p) => p.id);
					// Destructuring consumer can't accept an inlined literal
					refs.push({
						name: ids ? [...ids, ...idsInDestructuring] : idsInDestructuring,
						canInline: false
					});
				}
			);
			// An empty pattern (`const {} = x`) still reads `x` (RequireObjectCoercible),
			// so a specific export must stay referenced.
			if (refs.length > 0 || !ids) return refs;
		}
		return ids
			? [
					{
						name: ids,
						canMangle: true,
						// Need access the export value to trigger side effects for deferred module.
						// An inlined literal cannot be an assignment target at all.
						canInline:
							!this.assignment && !ImportPhaseUtils.isDefer(this.phase),
						written: this.assignment === true
					}
				]
			: Dependency.EXPORTS_OBJECT_REFERENCED;
	}

	/**
	 * Get referenced exports in destructuring of the namespace object, whose
	 * `default` is the whole exports object unless the module is an ES module.
	 * @param {ExportsType} exportsType exports type of the imported module
	 * @returns {ReferencedExports} referenced exports
	 */
	_getReferencedExportsInNamespaceDestructuring(exportsType) {
		const refs = this._getReferencedExportsInDestructuring();
		if (exportsType === "namespace") return refs;
		/** @type {ReferencedExports} */
		const unwrappedRefs = [];
		for (const ref of refs) {
			const name = Array.isArray(ref) ? ref : ref.name;
			if (name[0] !== "default") {
				unwrappedRefs.push(ref);
				continue;
			}
			if (exportsType === "dynamic" || name.length === 1) {
				return Dependency.EXPORTS_OBJECT_REFERENCED;
			}
			unwrappedRefs.push({ name: name.slice(1), canInline: false });
		}
		return unwrappedRefs;
	}

	/**
	 * Get effective export presence level.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {ExportPresenceMode} effective mode
	 */
	_getEffectiveExportPresenceLevel(moduleGraph) {
		if (this.exportPresenceMode !== ExportPresenceModes.AUTO) {
			return this.exportPresenceMode;
		}
		const buildMeta =
			/** @type {JavascriptModuleBuildMeta} */
			(
				/** @type {Module} */
				(moduleGraph.getParentModule(this)).buildMeta
			);
		// a runtime rejects named imports of JSON modules in any module
		return buildMeta.strictHarmonyModule ||
			(this.attributes !== undefined && this.attributes.type === "json")
			? ExportPresenceModes.ERROR
			: ExportPresenceModes.WARN;
	}

	/**
	 * Returns warnings.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | null | undefined} warnings
	 */
	getWarnings(moduleGraph) {
		const exportsPresence = this._getEffectiveExportPresenceLevel(moduleGraph);
		if (exportsPresence === ExportPresenceModes.WARN) {
			return this._getErrors(moduleGraph);
		}
		return null;
	}

	/**
	 * Returns errors.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | null | undefined} errors
	 */
	getErrors(moduleGraph) {
		const exportsPresence = this._getEffectiveExportPresenceLevel(moduleGraph);
		if (exportsPresence === ExportPresenceModes.ERROR) {
			return this._getErrors(moduleGraph);
		}
		return null;
	}

	/**
	 * Returns errors.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | undefined} errors
	 */
	_getErrors(moduleGraph) {
		const ids = this.getIds(moduleGraph);
		return this.getLinkingErrors(
			moduleGraph,
			ids,
			`(imported as '${this.name}')`
		);
	}

	/**
	 * implement this method to allow the occurrence order plugin to count correctly
	 * @returns {number} count how often the id is used in this dependency
	 */
	getNumberOfIdOccurrences() {
		return 0;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		const { write } = context;
		write(this.ids);
		write(this.name);
		write(this.range);
		write(this.idRanges);
		write(this.exportPresenceMode);
		write(this.namespaceObjectAsContext);
		write(this.call);
		write(this.directImport);
		write(this.shorthand);
		write(this.asiSafe);
		write(this.usedByExports);
		write(this.referencedPropertiesInDestructuring);
		write(this.branchGuards);
		write(this.assignment);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// This class reads its fields before its base class does.
		const c0 =
			/** @type {ObjectDeserializerContext<[ESMImportSpecifierDependency["ids"], ESMImportSpecifierDependency["name"], ESMImportSpecifierDependency["range"], ESMImportSpecifierDependency["idRanges"], ESMImportSpecifierDependency["exportPresenceMode"], ESMImportSpecifierDependency["namespaceObjectAsContext"], ESMImportSpecifierDependency["call"], ESMImportSpecifierDependency["directImport"], ESMImportSpecifierDependency["shorthand"], ESMImportSpecifierDependency["asiSafe"], ESMImportSpecifierDependency["usedByExports"], ESMImportSpecifierDependency["referencedPropertiesInDestructuring"], ESMImportSpecifierDependency["branchGuards"], ESMImportSpecifierDependency["assignment"], ...ComplexSerializableType[]]>} */
			(context);
		this.ids = c0.read();
		const c1 = c0.rest;
		this.name = c1.read();
		const c2 = c1.rest;
		this.range = c2.read();
		const c3 = c2.rest;
		this.idRanges = c3.read();
		const c4 = c3.rest;
		this.exportPresenceMode = c4.read();
		const c5 = c4.rest;
		this.namespaceObjectAsContext = c5.read();
		const c6 = c5.rest;
		this.call = c6.read();
		const c7 = c6.rest;
		this.directImport = c7.read();
		const c8 = c7.rest;
		this.shorthand = c8.read();
		const c9 = c8.rest;
		this.asiSafe = c9.read();
		const c10 = c9.rest;
		this.usedByExports = c10.read();
		const c11 = c10.rest;
		this.referencedPropertiesInDestructuring = c11.read();
		const c12 = c11.rest;
		this.branchGuards = c12.read();
		const c13 = c12.rest;
		this.assignment = c13.read();
		const c14 = c13.rest;
		super.deserialize(c14);
	}
}

makeSerializable(ESMImportSpecifierDependency, [
	"webpack/lib/dependencies/esm/ESMImportSpecifierDependency",
	// TODO in the next major release: remove, it restores the packs written
	// under the name the file had before the ESM rename
	"webpack/lib/dependencies/HarmonyImportSpecifierDependency"
]);

ESMImportSpecifierDependency.Template = class ESMImportSpecifierDependencyTemplate extends (
	ESMImportDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const dep = /** @type {ESMImportSpecifierDependency} */ (dependency);
		const { moduleGraph, module, runtime, initFragments } = templateContext;
		const connection = moduleGraph.getConnection(dep);
		const ids = dep.getIds(moduleGraph);

		if (
			connection &&
			!connection.isTargetActive(runtime) &&
			!isExportInlined(moduleGraph, connection.module, ids, runtime)
		) {
			/** @type {DependencyTemplateContext["initFragments"][number]} */
			const fragment = new InitFragment(
				`/* unused harmony import specifier */ var ${dep.name};\n`,
				InitFragment.STAGE_ESM_IMPORTS,
				0,
				`unused import specifier ${dep.name}`
			);
			initFragments.push(
				/** @type {JavascriptModuleBuildInfo} */ (module.buildInfo).scopeLog ===
					undefined
					? fragment
					: getInsertedNames().logFragment(fragment, [["var", dep.name, false]])
			);

			return;
		}

		const {
			trimmedRange: [trimmedRangeStart, trimmedRangeEnd],
			trimmedIds
		} = getTrimmedIdsAndRange(ids, dep.range, dep.idRanges, moduleGraph, dep);

		const exportExpr = this._getCodeForIds(
			dep,
			source,
			templateContext,
			trimmedIds,
			connection,
			dep.asiSafe,
			dep.namespaceObjectAsContext && trimmedIds.length === ids.length
		);
		if (dep.shorthand) {
			source.replace(
				trimmedRangeStart,
				trimmedRangeEnd - 1,
				expandShorthandProperty(dep.name, exportExpr)
			);
		} else {
			source.replace(trimmedRangeStart, trimmedRangeEnd - 1, exportExpr);
		}

		if (dep.referencedPropertiesInDestructuring) {
			let prefixedIds = ids;
			// `default` of a namespace object that is the exports object itself
			let unwrapDefault = false;

			if (ids.length === 0 || ids[0] === "default") {
				const selfModule =
					/** @type {Module} */
					(moduleGraph.getParentModule(dep));
				const importedModule =
					/** @type {Module} */
					(moduleGraph.getModule(dep));
				const exportsType = importedModule.getExportsType(
					moduleGraph,
					/** @type {JavascriptModuleBuildMeta} */
					(selfModule.buildMeta).strictHarmonyModule
				);
				if (
					exportsType === "default-only" ||
					exportsType === "default-with-named"
				) {
					if (ids.length === 0) {
						unwrapDefault = true;
					} else {
						prefixedIds = ids.slice(1);
					}
				}
			}

			/** @type {{ ids: Ids, range: Range, shorthand: boolean | string, computed: boolean | undefined }[]} */
			const replacementsInDestructuring = [];
			traverseDestructuringAssignmentProperties(
				dep.referencedPropertiesInDestructuring,
				undefined,
				(stack) => {
					const property = stack[stack.length - 1];
					replacementsInDestructuring.push({
						ids: stack.map((p) => p.id),
						range: property.range,
						shorthand: property.shorthand,
						computed: property.computed
					});
				}
			);
			// loop-invariant: resolve the imported module's exports info once
			const destructuredExportsInfo = moduleGraph.getExportsInfo(
				/** @type {Module} */ (moduleGraph.getModule(dep))
			);
			for (const {
				ids,
				shorthand,
				range,
				computed
			} of replacementsInDestructuring) {
				/** @type {Ids} */
				const concatedIds =
					unwrapDefault && ids[0] === "default"
						? ids.slice(1)
						: [...prefixedIds, ...ids];
				if (concatedIds.length === 0) continue;
				const used = destructuredExportsInfo.getUsedName(concatedIds, runtime);
				if (used === false) {
					return;
				} else if (isInlinedUsedName(used)) {
					throw new Error(
						`Should not inline for destructuring name ${concatedIds.join(".")}`
					);
				}
				// Destructuring can't consume an inlined literal - should be unreachable
				// because the consumer-side canInline=false suppresses inlining there.
				if (!Array.isArray(used)) continue;
				const newName = used[used.length - 1];
				const name = concatedIds[concatedIds.length - 1];
				if (newName === name) continue;

				const comment = `${Template.toNormalComment(name)} `;
				const key = comment + JSON.stringify(newName);
				if (computed) {
					// The parser walked the key expression, so keep it evaluated in
					// place for the replacements nested in it.
					source.insert(range[0], "(");
					source.insert(range[1], `, ${key})`);
					continue;
				}
				source.replace(
					range[0],
					range[1] - 1,
					shorthand ? `${key}: ${name}` : `${key}`
				);
			}
		}
	}

	/**
	 * Returns generated code.
	 * @param {ESMImportSpecifierDependency} dep dependency
	 * @param {ReplaceSource} source source
	 * @param {DependencyTemplateContext} templateContext context
	 * @param {Ids} ids ids
	 * @param {ModuleGraphConnection | undefined} connection the resolved connection for dep
	 * @param {boolean | undefined=} asiSafe whether the code may start without a `;`, which only a statement start needs
	 * @param {boolean=} namespaceObjectAsContext preserve namespace receiver as call context
	 * @returns {string} generated code
	 */
	_getCodeForIds(
		dep,
		source,
		templateContext,
		ids,
		connection,
		asiSafe = dep.asiSafe,
		namespaceObjectAsContext = dep.namespaceObjectAsContext
	) {
		const { moduleGraph, module, runtime, concatenationScope } =
			templateContext;
		/** @type {string} */
		let exportExpr;

		if (
			connection &&
			concatenationScope &&
			concatenationScope.isModuleInScope(connection.module)
		) {
			// a side-effect-free target leaves no side-effect import to do this
			this._applyWrappedImport(dep, templateContext, connection.module);
			if (ids.length === 0) {
				exportExpr = concatenationScope.createModuleReference(
					connection.module,
					{
						asiSafe,
						deferredImport: ImportPhaseUtils.isDefer(dep.phase),
						// A bare namespace value that isn't destructured may escape, so
						// allow a decoupled namespace object that keeps the original names.
						// Deferred imports keep their special namespace object.
						mangleableNamespace:
							!dep.referencedPropertiesInDestructuring &&
							!ImportPhaseUtils.isDefer(dep.phase)
					}
				);
			} else if (namespaceObjectAsContext) {
				exportExpr =
					concatenationScope.createModuleReference(connection.module, {
						ids: ids.length > 1 ? ids.slice(0, -1) : undefined,
						asiSafe,
						deferredImport: ImportPhaseUtils.isDefer(dep.phase)
					}) + propertyAccess([ids[ids.length - 1]]);
			} else {
				exportExpr = concatenationScope.createModuleReference(
					connection.module,
					{
						ids,
						call: dep.call,
						directImport: dep.directImport,
						asiSafe,
						deferredImport: ImportPhaseUtils.isDefer(dep.phase)
					}
				);
				// Concatenation merges the binding into a plain local a write would
				// succeed against. A throwing setter restores the TypeError in sloppy
				// mode too, and SWC drops a write to a getter-only property.
				if (
					dep.assignment &&
					// a trimmed chain is only read: its untrimmed rest takes the write
					ids.length === dep.getIds(moduleGraph).length &&
					isNamespaceBinding(moduleGraph, connection.module, ids)
				) {
					// the local binding, the one name here an export is free not to
					// spell as an identifier: `import { "a-b" as ab }`
					const holder = `{ get ${dep.name}() { return ${exportExpr}; }, set ${dep.name}(_) { throw new TypeError("Assignment to constant variable."); } }`;
					exportExpr = `${asiSafe ? "" : ";"}(${holder}).${dep.name}`;
				}
			}
		} else {
			super.apply(dep, source, templateContext);

			const { runtimeTemplate, initFragments, runtimeRequirements } =
				templateContext;
			// the getter allocates, and only a linked import reads the fragments
			const chunkInitFragments = runtimeTemplate._crossChunkImports
				? templateContext.chunkInitFragments
				: undefined;

			exportExpr = runtimeTemplate.exportFromImport({
				moduleGraph,
				module: /** @type {Module} */ (moduleGraph.getModule(dep)),
				chunkGraph: templateContext.chunkGraph,
				request: dep.request,
				exportName: ids,
				originModule: module,
				asiSafe: dep.shorthand ? true : asiSafe,
				isCall: dep.call,
				callContext: !dep.directImport,
				defaultInterop: true,
				importVar: dep.getImportVar(moduleGraph),
				initFragments,
				runtime,
				runtimeRequirements,
				dependency: dep,
				// A bare namespace value that isn't destructured may escape, so allow a
				// decoupled namespace object that keeps the original export names.
				// Deferred imports keep their special namespace object.
				mangleableNamespace:
					ids.length === 0 &&
					!dep.referencedPropertiesInDestructuring &&
					!ImportPhaseUtils.isDefer(dep.phase),
				chunkInitFragments
			});

			// Only a bare reference reads exactly what the binding names.
			if (
				dep.directImport === true &&
				templateContext.dependencyTemplates.importBindingScopes
			) {
				// A call site drops the `this` a member access would bind, which is
				// a statement's concern rather than the binding's value.
				const value = dep.call
					? runtimeTemplate.exportFromImport({
							moduleGraph,
							module: /** @type {Module} */ (moduleGraph.getModule(dep)),
							chunkGraph: templateContext.chunkGraph,
							request: dep.request,
							exportName: ids,
							originModule: module,
							asiSafe: true,
							isCall: false,
							callContext: false,
							defaultInterop: true,
							importVar: dep.getImportVar(moduleGraph),
							initFragments,
							runtime,
							runtimeRequirements,
							dependency: dep,
							mangleableNamespace: false,
							chunkInitFragments
						})
					: exportExpr;
				if (!value.startsWith(";")) {
					this._recordImportBinding(templateContext, dep.name, value);
				}
			}
		}
		return exportExpr;
	}
};

ESMImportSpecifierDependency.idsSymbol = idsSymbol;

/** @type {Set<keyof DependencyKinds>} */
ESMImportSpecifierDependency.KINDS = new Set([
	...ESMImportDependency.KINDS,
	"esm-import-specifier"
]);

module.exports = ESMImportSpecifierDependency;
