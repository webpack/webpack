/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const NormalModule = require("../module/NormalModule");
const makeSerializable = require("../util/makeSerializable");

/** @import { AssetInfo } from "../Compilation.js" */
/** @import AssetGenerator from "./AssetGenerator.js" */
/** @import { BuildMeta } from "../module/Module.js" */
/**
 * @import {
 * 	NormalModuleBuildInfo,
 * 	NormalModuleState,
 * 	NormalModuleCreateData
 * } from "../module/NormalModule.js"
 */

/**
 * Defines the build info properties specific to asset modules.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownAssetModuleBuildInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownAssetModuleBuildInfo
 * @property {boolean=} dataUrl whether the asset is inlined as a data url
 * @property {string=} filename
 * @property {AssetInfo=} assetInfo
 * @property {string=} fullContentHash
 * @property {string=} assetResource the resource this asset is named after, when
 * something re-encoded it. Unlike `matchResource` this is serialized, so a
 * rename set while building survives the persistent cache
 */

/** @typedef {NormalModuleBuildInfo & KnownAssetModuleBuildInfo} AssetModuleBuildInfo */

/**
 * An asset module before or after its build, typed with its build info.
 * @typedef {NormalModule & { buildInfo?: AssetModuleBuildInfo }} AssetNormalModule
 */

/**
 * A built asset module, typed with its build info and build meta.
 * @typedef {NormalModule & { buildInfo: AssetModuleBuildInfo, buildMeta: BuildMeta }} BuiltAssetModule
 */

/** @typedef {NormalModuleState & { buildInfo: AssetModuleBuildInfo }} AssetModuleState */

/**
 * Module class for all `asset/*` modules. Asset-specific properties should live here instead of `NormalModule`.
 * @extends {NormalModule<AssetModuleState>}
 */
class AssetModule extends NormalModule {
	/**
	 * @param {NormalModuleCreateData} options options object
	 * @param {boolean=} sideEffectFree whether asset modules are side-effect-free (`AssetModulesPluginOptions`)
	 */
	constructor(options, sideEffectFree) {
		super(options);

		// The `binary` generator option, which only the `asset`, `asset/inline` and `asset/resource` generators take
		const { binary } = /** @type {Partial<AssetGenerator>} */ (
			options.generator || {}
		);
		if (binary !== undefined) this.binary = binary;

		if (sideEffectFree) {
			this.factoryMeta = { sideEffectFree: true };
		}
	}
}

makeSerializable(AssetModule, "webpack/lib/asset/AssetModule");

module.exports = AssetModule;
