/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const NormalModule = require("../module/NormalModule");
const makeSerializable = require("../util/makeSerializable");

/** @import { BuildMeta } from "../module/Module.js" */
/** @import { PackedScopeLog } from "./PackedScopeLog.js" */
/**
 * @import {
 * 	NormalModuleBuildInfo,
 * 	NormalModuleCreateData
 * } from "../module/NormalModule.js"
 */

/**
 * Defines the build info properties specific to javascript modules.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownJavascriptModuleBuildInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownJavascriptModuleBuildInfo
 * @property {string=} moduleConcatenationBailout using in CommonJs
 * @property {string=} moduleConcatenationRootBailout what rules the module out as a concatenation root, while it may still be an inner module
 * @property {boolean=} needCreateRequire using in APIPlugin
 * @property {boolean=} usingPublicPathOverride module reassigns `__webpack_public_path__` at runtime, using in APIPlugin
 * @property {Set<string>=} pureFunctions names of locally declared functions known to be free of side effects
 * @property {boolean=} inlineExports whether this module was parsed with `optimization.inlineExports` enabled (gates inlining of its exports)
 * @property {boolean=} topLevelReturn the module has a `return` at its top level, so it cannot be inlined unwrapped
 * @property {number[]=} typeScriptRanges what a TypeScript module's parse skipped, as the syntax parser's `typeRanges`, which its generated code blanks
 * @property {PackedScopeLog=} scopeLog the names and scopes an ES module's parse logged, which concatenation reads in place of parsing its generated code again
 */

/** @typedef {NormalModuleBuildInfo & KnownJavascriptModuleBuildInfo} JavascriptModuleBuildInfo */

// TODO in the next major release: rename `strictHarmonyModule` to `strictESMModule`
/**
 * Defines the build meta properties specific to javascript modules.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownJavascriptModuleBuildMeta { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownJavascriptModuleBuildMeta
 * @property {boolean=} strictHarmonyModule
 * @property {boolean=} treatAsCommonJs
 */

/** @typedef {BuildMeta & KnownJavascriptModuleBuildMeta} JavascriptModuleBuildMeta */

/**
 * A javascript module before or after its build, typed with its build info and build meta.
 * @typedef {NormalModule & { buildInfo?: JavascriptModuleBuildInfo, buildMeta?: JavascriptModuleBuildMeta }} JavascriptNormalModule
 */

/**
 * A built javascript module, typed with its build info and build meta.
 * @typedef {NormalModule & { buildInfo: JavascriptModuleBuildInfo, buildMeta: JavascriptModuleBuildMeta }} BuiltJavascriptModule
 */

/**
 * Module class for all `javascript/*` modules. JavaScript-specific properties should live here instead of `NormalModule`.
 */
class JavascriptModule extends NormalModule {
	/**
	 * @param {NormalModuleCreateData} options options object
	 */
	constructor(options) {
		super(options);

		// Redeclared with the javascript specific shape
		/** @type {JavascriptModuleBuildInfo | undefined} */
		this.buildInfo = undefined;
		/** @type {JavascriptModuleBuildMeta | undefined} */
		this.buildMeta = undefined;
	}
}

makeSerializable(JavascriptModule, "webpack/lib/javascript/JavascriptModule");

module.exports = JavascriptModule;
