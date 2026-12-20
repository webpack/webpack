/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const isGeneratorLowered = require("../../async-modules/isGeneratorLowered");
const { UsageState } = require("../../graph/ExportsInfo");
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const InitFragment = require("../../template/InitFragment");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const NullDependency = require("../core/NullDependency");

// Required here rather than at the top: the deferred-namespace runtime imports
// dependencies from here.
const getDeferredCycleHelpers = memoize(() =>
	require("../../runtime/MakeDeferredNamespaceObjectRuntime")
);

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency, { DependencyKinds } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import Module, { BuildMeta } from "../../module/Module.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import ChunkGraph, { ModuleId } from "../../graph/ChunkGraph.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[boolean]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[boolean]>} ObjectSerializerContext */

class ESMCompatibilityDependency extends NullDependency {
	/**
	 * Creates an instance of ESMCompatibilityDependency.
	 * @param {boolean} usesTopLevelUsingDeclaration whether the module scope holds a `using`/`await using` declaration, so its resources must be disposed before the module reports completion
	 */
	constructor(usesTopLevelUsingDeclaration) {
		super();
		/** @type {boolean} */
		this.usesTopLevelUsingDeclaration = usesTopLevelUsingDeclaration;
	}

	get type() {
		return "harmony export header";
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.usesTopLevelUsingDeclaration);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.usesTopLevelUsingDeclaration = context.read();
		super.deserialize(context.rest);
	}
}

makeSerializable(ESMCompatibilityDependency, [
	"webpack/lib/dependencies/esm/ESMCompatibilityDependency",
	// TODO in the next major release: remove, it restores the packs written
	// under the name the file had before the ESM rename
	"webpack/lib/dependencies/HarmonyCompatibilityDependency"
]);

/**
 * Key shared by the async modules of one strongly-connected component. The spec
 * records one `[[EvaluationError]]` per component, so a member that already
 * fulfilled still has to report the root's error afterwards.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @param {Module} module the async module
 * @returns {ModuleId | null} the group key, or null when it is not in an async cycle
 */
const getAsyncCycleGroupId = (moduleGraph, chunkGraph, module) => {
	const { getDeferredCycleModules } = getDeferredCycleHelpers();
	const peers = getDeferredCycleModules(moduleGraph, module);
	if (peers === null) return null;
	// The component's smallest async member id names the group, so every member
	// emits the same key and none has to carry the whole peer list.
	/** @type {ModuleId | null} */
	let groupId = null;
	let asyncPeerCount = 0;
	for (const peer of peers) {
		if (!moduleGraph.isAsync(peer)) continue;
		asyncPeerCount++;
		const id = chunkGraph.getModuleId(peer);
		if (id !== null && (groupId === null || `${id}` < `${groupId}`)) {
			groupId = id;
		}
	}
	if (asyncPeerCount === 0) return null;
	const ownId = chunkGraph.getModuleId(module);
	if (ownId !== null && (groupId === null || `${ownId}` < `${groupId}`)) {
		groupId = ownId;
	}
	return groupId;
};

ESMCompatibilityDependency.Template = class ESMExportDependencyTemplate extends (
	NullDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(
		dependency,
		source,
		{
			module,
			runtimeTemplate,
			moduleGraph,
			chunkGraph,
			initFragments,
			runtimeRequirements,
			runtime,
			concatenationScope,
			getData
		}
	) {
		// a wrapped module has a real exports object that still needs `__esModule`
		if (concatenationScope && !concatenationScope.isWrapped()) return;
		const exportsInfo = moduleGraph.getExportsInfo(module);
		if (
			exportsInfo.getReadOnlyExportInfo("__esModule").getUsed(runtime) !==
			UsageState.Unused
		) {
			const meta = moduleGraph.getMetaIfExisting(module);
			const onDemand =
				!concatenationScope && meta && meta.onDemandExports && getData;
			const data = onDemand ? getData() : undefined;
			const content = runtimeTemplate.defineEsModuleFlagStatement({
				exportsArgument: module.exportsArgument,
				runtimeRequirements:
					(data && data.get("exportsRuntimeRequirements")) ||
					runtimeRequirements
			});

			if (data !== undefined) {
				const before = data.get("exportsSource");
				data.set("exportsSource", before ? `${before}${content}` : content);
			} else {
				initFragments.push(
					new InitFragment(
						content,
						InitFragment.STAGE_ESM_EXPORTS,
						0,
						"harmony compatibility"
					)
				);
			}
		}
		if (moduleGraph.isAsync(module)) {
			runtimeRequirements.add(RuntimeGlobals.module);
			// Only `strictModuleErrorHandling` keeps a recorded error for later
			// requires, so the component's peers are worth naming only then.
			const cycleGroupId = runtimeTemplate.compilation.options.output
				.strictModuleErrorHandling
				? getAsyncCycleGroupId(moduleGraph, chunkGraph, module)
				: null;
			// The group is keyed by module id, so the runtime needs `module.id`.
			if (cycleGroupId !== null) {
				runtimeRequirements.add(RuntimeGlobals.moduleId);
			}
			const isAsyncBody = /** @type {BuildMeta} */ (module.buildMeta).async;
			const hasAwait =
				cycleGroupId === null
					? isAsyncBody
						? ", 1"
						: ""
					: `, ${isAsyncBody ? 1 : 0}, ${JSON.stringify(cycleGroupId)}`;
			// A module-scope `await using` is disposed when its scope ends, so the body
			// needs a block that closes before the module reports completion -
			// otherwise dependents run before disposal is awaited.
			const { usesTopLevelUsingDeclaration } =
				/** @type {ESMCompatibilityDependency} */ (dependency);
			const blockStart = usesTopLevelUsingDeclaration ? " {" : "";
			const blockEnd = usesTopLevelUsingDeclaration ? "\n}" : "";
			// Target has no `async`/`await` but has generators: drive the body as a
			// generator so `await` becomes `yield`, keeping the module in a single
			// scope (unlike a `.then` callback) without transpiling to a state machine.
			if (isGeneratorLowered(module, moduleGraph, runtimeTemplate)) {
				runtimeRequirements.add(RuntimeGlobals.asyncModuleGenerator);
				initFragments.push(
					new InitFragment(
						`${RuntimeGlobals.asyncModule}(${module.moduleArgument}, ${RuntimeGlobals.asyncModuleGenerator}(function* (__webpack_handle_async_dependencies__, __webpack_async_result__) { try {${blockStart}\n`,
						InitFragment.STAGE_ASYNC_BOUNDARY,
						0,
						undefined,
						`${blockEnd}\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } })${hasAwait});`
					)
				);
			} else {
				runtimeRequirements.add(RuntimeGlobals.asyncModule);
				initFragments.push(
					new InitFragment(
						runtimeTemplate.supportsArrowFunction()
							? `${RuntimeGlobals.asyncModule}(${module.moduleArgument}, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {${blockStart}\n`
							: `${RuntimeGlobals.asyncModule}(${module.moduleArgument}, async function (__webpack_handle_async_dependencies__, __webpack_async_result__) { try {${blockStart}\n`,
						InitFragment.STAGE_ASYNC_BOUNDARY,
						0,
						undefined,
						`${blockEnd}\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } }${hasAwait});`
					)
				);
			}
		}
	}
};

/** @type {Set<keyof DependencyKinds>} */
ESMCompatibilityDependency.KINDS = new Set([
	...NullDependency.KINDS,
	"esm-compatibility"
]);

module.exports = ESMCompatibilityDependency;
