/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const ConcatenationScope = require("../../optimize/ConcatenationScope");
const { isInlinedUsedName } = require("../../optimize/InlineExports");
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const InitFragment = require("../../template/InitFragment");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const { propertyAccess } = require("../../util/property");

const NullDependency = require("../core/NullDependency");
const ESMExportInitFragment = require("./ESMExportInitFragment");

const getLinkedBindings = memoize(() => require("../../esm/linkedBindings"));
const getInsertedNames = memoize(() =>
	require("../../javascript/insertedNames")
);

const { ExportBindingType } = ESMExportInitFragment;

const DEFAULT_EXPORT_NAME = "default";

/** @import { ReplaceSource } from "webpack-sources" */
/** @import { ExportsSpec, LazyRole, UpdateHashContext } from "../../graph/Dependency.js" */
/** @import Module, { BuildInfo } from "../../module/Module.js" */
/** @import Hash from "../../util/Hash.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { ConnectionState } from "../../graph/ModuleGraphConnection.js" */
/** @import { InlinedValue } from "../../optimize/InlineExports.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import { InsertedDeclarationKind, InsertedName } from "../../javascript/insertedNames.js" */
/** @typedef {string | { id?: string | undefined, range: Range, prefix: string, suffix: string }} DeclarationId */
/** @typedef {GenericObjectDeserializerContext<[Range, Range, string, DeclarationId | undefined, boolean, boolean, InlinedValue | undefined]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Range, Range, string, DeclarationId | undefined, boolean, boolean, InlinedValue | undefined]>} ObjectSerializerContext */
/** @import { ExportMap } from "./ESMExportInitFragment.js" */
/**
 * @import {
 * 	JavascriptModuleBuildInfo
 * } from "../../javascript/JavascriptModule.js"
 */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */

class ESMExportExpressionDependency extends NullDependency {
	/**
	 * Creates an instance of ESMExportExpressionDependency.
	 * @param {Range} range range
	 * @param {Range} rangeStatement range statement
	 * @param {string} prefix prefix
	 * @param {string | { id?: string | undefined, range: Range, prefix: string, suffix: string }=} declarationId declaration id
	 * @param {InlinedValue=} constValue inlined primitive when `export default <const>` is inline-eligible
	 */
	constructor(range, rangeStatement, prefix, declarationId, constValue) {
		super();
		this.range = range;
		this.rangeStatement = rangeStatement;
		/** @type {string} */
		this.prefix = prefix;
		this.declarationId = declarationId;
		this.constValue = constValue;
		/** @type {boolean} */
		this.isAnonymousDefault = false;
		/** @type {boolean} */
		this.isAnonymousDefaultClass = false;
	}

	get type() {
		return "harmony export expression";
	}

	/**
	 * Returns how this dependency may be deferred when its parent module is side-effect-free (lazy barrel optimization).
	 * @returns {LazyRole | null} lazy classification, null when it must be processed eagerly
	 */
	get lazyRole() {
		return Dependency.LAZY_LOCAL_EXPORT;
	}

	/**
	 * Returns the export name for a `LAZY_LOCAL_EXPORT`/`LAZY_NAMED_REEXPORT` classification (lazy barrel optimization).
	 * @returns {string | null} export name, null when not applicable
	 */
	get lazyName() {
		return DEFAULT_EXPORT_NAME;
	}

	/**
	 * Returns the exported names
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {ExportsSpec | undefined} export names
	 */
	getExports(moduleGraph) {
		const module = moduleGraph.getParentModule(this);
		const pureFunctions =
			module &&
			module.buildInfo &&
			/** @type {JavascriptModuleBuildInfo} */ (module.buildInfo).pureFunctions;
		const isPure = Boolean(
			pureFunctions && pureFunctions.has(DEFAULT_EXPORT_NAME)
		);

		return {
			exports: [
				{
					name: DEFAULT_EXPORT_NAME,
					isPure: isPure || undefined,
					inlined: this.constValue
				}
			],
			priority: 1,
			terminalBinding: true,
			dependencies: undefined
		};
	}

	/**
	 * Gets module evaluation side effects state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this dependency connects the module to referencing modules
	 */
	getModuleEvaluationSideEffectsState(moduleGraph) {
		// The expression/declaration is already covered by SideEffectsFlagPlugin
		return false;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		// the module's cycles, known only after it is built, pick value or getter
		const module = /** @type {Module} */ (
			context.chunkGraph.moduleGraph.getParentModule(this)
		);
		hash.update(
			/** @type {BuildInfo} */ (module.buildInfo).isCircular === false
				? "value"
				: "getter"
		);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.range)
			.write(this.rangeStatement)
			.write(this.prefix)
			.write(this.declarationId)
			.write(this.isAnonymousDefault)
			.write(this.isAnonymousDefaultClass)
			.write(this.constValue);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.range = context.read();
		const c1 = context.rest;
		this.rangeStatement = c1.read();
		const c2 = c1.rest;
		this.prefix = c2.read();
		const c3 = c2.rest;
		this.declarationId = c3.read();
		const c4 = c3.rest;
		this.isAnonymousDefault = c4.read();
		const c5 = c4.rest;
		this.isAnonymousDefaultClass = c5.read();
		const c6 = c5.rest;
		this.constValue = c6.read();
		super.deserialize(c6.rest);
	}
}

makeSerializable(ESMExportExpressionDependency, [
	"webpack/lib/dependencies/esm/ESMExportExpressionDependency",
	// TODO in the next major release: remove, it restores the packs written
	// under the name the file had before the ESM rename
	"webpack/lib/dependencies/HarmonyExportExpressionDependency"
]);

/**
 * Replaces a range, logging the declarations the text holds where known.
 * @param {ReplaceSource} source the source to edit
 * @param {number} start where the range starts
 * @param {number} end where it ends, inclusive
 * @param {string} text the text to put there
 * @param {InsertedName[] | undefined} names the declarations the text holds, when logged
 * @returns {void}
 */
const replace = (source, start, end, text, names) => {
	if (names === undefined) {
		source.replace(start, end, text);
	} else {
		getInsertedNames().replaceLogged(source, start, end, text, names);
	}
};

/**
 * Returns the statement that sets `.name` of an anonymous default export to "default".
 * @param {string} name the binding of the default export
 * @param {DependencyTemplateContext} templateContext the context object
 * @returns {string} the statement
 */
const setAnonymousDefaultName = (name, templateContext) => {
	const { module, moduleGraph, runtimeTemplate } = templateContext;
	// a linked scope runs at its chunk's top level, where no `__webpack_require__` is bound
	if (
		runtimeTemplate._crossChunkImports &&
		getLinkedBindings().getLinkedBinding(moduleGraph, module) !== undefined
	) {
		return `Object.defineProperty(${name}, "name", { value: "default", configurable: true });`;
	}
	templateContext.runtimeRequirements.add(
		RuntimeGlobals.setAnonymousDefaultName
	);
	return `${RuntimeGlobals.setAnonymousDefaultName}(${name});`;
};

ESMExportExpressionDependency.Template = class ESMExportDependencyTemplate extends (
	NullDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const {
			module,
			moduleGraph,
			runtimeTemplate,
			runtimeRequirements,
			initFragments,
			runtime
		} = templateContext;
		// only a module whose build parse kept a scope log has its declarations logged
		const logs =
			/** @type {BuildInfo} */ (module.buildInfo).scopeLog !== undefined;
		// a wrapped module's default binding is unreachable from the shared scope
		const concatenationScope =
			templateContext.concatenationScope &&
			!templateContext.concatenationScope.isWrapped()
				? templateContext.concatenationScope
				: undefined;
		const dep = /** @type {ESMExportExpressionDependency} */ (dependency);
		const { declarationId } = dep;
		const exportsName = module.exportsArgument;
		const meta = moduleGraph.getMetaIfExisting(module);

		const onDemand =
			!concatenationScope &&
			meta !== undefined &&
			meta.onDemandExports === true;

		if (declarationId) {
			/** @type {string} */
			let name;
			if (typeof declarationId === "string") {
				name = declarationId;
			} else {
				name = ConcatenationScope.DEFAULT_EXPORT;
				// the function's parameters and body stay the original's
				replace(
					source,
					declarationId.range[0],
					declarationId.range[1] - 1,
					`${declarationId.prefix}${name}${declarationId.suffix}`,
					logs ? [["function", name, false]] : undefined
				);
			}

			const used = concatenationScope
				? undefined
				: moduleGraph
						.getExportsInfo(module)
						.getUsedName(DEFAULT_EXPORT_NAME, runtime);

			if (concatenationScope) {
				concatenationScope.registerExport(DEFAULT_EXPORT_NAME, name);
			} else if (used) {
				/** @type {ExportMap} */
				const map = new Map();
				map.set(used, {
					value: `/* export default binding */ ${name}`,
					type: ExportBindingType.Getter,
					finalName: name
				});
				initFragments.push(
					new ESMExportInitFragment(exportsName, map, undefined, onDemand)
				);
			}

			source.replace(
				dep.rangeStatement[0],
				dep.range[0] - 1,
				`/* harmony default export */ ${dep.prefix}`
			);

			if (
				typeof declarationId !== "string" &&
				dep.isAnonymousDefault &&
				(concatenationScope || used)
			) {
				// Fix .name for anonymous default export function declarations
				// see test/external/test262-cases/test/language/module-code/instn-named-bndng-dflt-fun-anon.js cspell:disable-line
				initFragments.push(
					new InitFragment(
						`${setAnonymousDefaultName(name, templateContext)}\n`,
						InitFragment.STAGE_ESM_EXPORTS,
						2
					)
				);
			}
		} else {
			/** @type {string} */
			let content;
			/** @type {InsertedDeclarationKind | undefined} */
			let kind;
			let name = ConcatenationScope.DEFAULT_EXPORT;
			let defaultIsUsed = Boolean(concatenationScope);
			if (runtimeTemplate.supportsConst()) {
				content = `/* harmony default export */ const ${name} = `;
				kind = "const";
				if (concatenationScope) {
					concatenationScope.registerExport(DEFAULT_EXPORT_NAME, name);
				} else {
					const used = moduleGraph
						.getExportsInfo(module)
						.getUsedName(DEFAULT_EXPORT_NAME, runtime);
					if (isInlinedUsedName(used)) {
						content = `/* inlined harmony default export */ const ${name} = `;
						kind = "const";
					} else if (used) {
						defaultIsUsed = true;
						runtimeRequirements.add(RuntimeGlobals.exports);
						// `export default <expr>` binds an immutable const declaration
						const valueFormat =
							/** @type {BuildInfo} */ (module.buildInfo).isCircular === false;

						/** @type {ExportMap} */
						const map = new Map();
						map.set(used, {
							value: name,
							type: valueFormat
								? ExportBindingType.Value
								: ExportBindingType.Getter,
							finalName: name
						});
						initFragments.push(
							new ESMExportInitFragment(exportsName, map, undefined, onDemand)
						);
					} else {
						content = `/* unused harmony default export */ var ${name} = `;
						kind = "var";
					}
				}
			} else if (concatenationScope) {
				content = `/* harmony default export */ var ${name} = `;
				kind = "var";
				concatenationScope.registerExport(DEFAULT_EXPORT_NAME, name);
			} else {
				const used = moduleGraph
					.getExportsInfo(module)
					.getUsedName(DEFAULT_EXPORT_NAME, runtime);
				if (isInlinedUsedName(used)) {
					content = `/* inlined harmony default export */ var ${name} = `;
					kind = "var";
				} else if (used) {
					defaultIsUsed = true;
					runtimeRequirements.add(RuntimeGlobals.exports);
					// The TDZ is not reproduced here, `const` being unavailable. No local
					// binding is created either, so the anonymous-default `.name` fix-up
					// below names the assignment target instead. See issue #20793.
					name = `${exportsName}${propertyAccess(
						typeof used === "string" ? [used] : used
					)}`;
					content = `/* harmony default export */ ${name} = `;
				} else {
					content = `/* unused harmony default export */ var ${name} = `;
					kind = "var";
				}
			}

			// a scope analysis of the generated code reads the declaration from the log
			/** @type {InsertedName[] | undefined} */
			const declared =
				kind === undefined || !logs ? undefined : [[kind, name, true]];
			if (dep.range) {
				// `export default class {}` names the class "default", and a static
				// initializer reads that name before any later fix-up could run, so
				// the class is created as a property of that name instead.
				if (dep.isAnonymousDefaultClass) {
					replace(
						source,
						dep.rangeStatement[0],
						dep.range[0] - 1,
						`${content}{ ${DEFAULT_EXPORT_NAME}: (${dep.prefix}`,
						declared
					);
					source.replace(
						dep.range[1],
						dep.rangeStatement[1] - 0.5,
						`) }.${DEFAULT_EXPORT_NAME};`
					);
					return;
				}
				replace(
					source,
					dep.rangeStatement[0],
					dep.range[0] - 1,
					`${content}(${dep.prefix}`,
					declared
				);
				if (dep.isAnonymousDefault && defaultIsUsed) {
					// Fix .name for anonymous default export expressions
					// see test/external/test262-cases/test/language/module-code/eval-export-dflt-cls-anon.js cspell:disable-line
					source.replace(
						dep.range[1],
						dep.rangeStatement[1] - 0.5,
						`);\n${setAnonymousDefaultName(name, templateContext)}`
					);
				} else {
					source.replace(dep.range[1], dep.rangeStatement[1] - 0.5, ");");
				}
				return;
			}

			replace(
				source,
				dep.rangeStatement[0],
				dep.rangeStatement[1] - 1,
				content,
				declared
			);
		}
	}
};

module.exports = ESMExportExpressionDependency;
