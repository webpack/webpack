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
 * 	NormalModuleState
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
 * @property {(string | true)=} usingPublicPathOverride the value the module reassigns `__webpack_public_path__` to, or `true` when that is nothing a specifier can spell, using in APIPlugin
 * @property {boolean=} usingWebpackRequire module code reads `__webpack_require__` itself, so it may call any of its helpers, using in APIPlugin
 * @property {Set<string>=} pureFunctions names of locally declared functions known to be free of side effects
 * @property {boolean=} inlineExports whether this module was parsed with `optimization.inlineExports` enabled (gates inlining of its exports)
 * @property {boolean=} topLevelReturn the module has a `return` at its top level, so it cannot be inlined unwrapped
 * @property {number[]=} typeScriptRanges what a TypeScript module's parse skipped, as the syntax parser's `typeRanges`, which its generated code blanks
 * @property {boolean=} reservedNames whether the module's text spells a name ESM output reserves for its fill pass, read off the text when it is parsed for ESM output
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

/** @typedef {NormalModuleState & { buildInfo: JavascriptModuleBuildInfo, buildMeta: JavascriptModuleBuildMeta }} JavascriptModuleState */

/**
 * Module class for all `javascript/*` modules. JavaScript-specific properties should live here instead of `NormalModule`.
 * @extends {NormalModule<JavascriptModuleState>}
 */
class JavascriptModule extends NormalModule {}

makeSerializable(JavascriptModule, "webpack/lib/javascript/JavascriptModule");

module.exports = JavascriptModule;
