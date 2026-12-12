/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const NormalModule = require("../module/NormalModule");
const makeSerializable = require("../util/makeSerializable");

/**
 * @import {
 * 	NormalModuleBuildInfo,
 * 	NormalModuleCreateData
 * } from "../module/NormalModule.js"
 */
/** @import { HtmlEntryInfo } from "./HtmlModulesPlugin.js" */
/** @import { BuildMeta, ModuleKinds } from "../module/Module.js" */

/**
 * Defines the build info properties specific to html modules.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownHtmlModuleBuildInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownHtmlModuleBuildInfo
 * @property {Record<string, HtmlEntryInfo[]>=} htmlEntries entries collected from the document, grouped by kind
 * @property {boolean=} bom true when the page's source starts with a UTF-8 byte order mark, which its emitted file keeps
 * @property {string=} baseUrlPrefix `../` per `<base href>` path segment, prepended to the auto-public-path undo path so a relative base doesn't misdirect bundled URLs
 * @property {string=} fragmentContext the element whose inner HTML the page is, as `parser.html.as` names it; absent for a whole document
 */

/** @typedef {NormalModuleBuildInfo & KnownHtmlModuleBuildInfo} HtmlModuleBuildInfo */

/**
 * An html module before or after its build, typed with its build info.
 * @typedef {NormalModule & { buildInfo?: HtmlModuleBuildInfo }} HtmlNormalModule
 */

/**
 * A built html module, typed with its build info and build meta.
 * @typedef {NormalModule & { buildInfo: HtmlModuleBuildInfo, buildMeta: BuildMeta }} BuiltHtmlModule
 */

/**
 * Module class for `html` modules. HTML-specific properties should live here instead of `NormalModule`.
 */
class HtmlModule extends NormalModule {
	/**
	 * @param {NormalModuleCreateData} options options object
	 */
	constructor(options) {
		super(options);

		// Redeclared with the html specific shape
		/** @type {HtmlModuleBuildInfo | undefined} */
		this.buildInfo = undefined;
	}
}

makeSerializable(HtmlModule, "webpack/lib/html/HtmlModule");

/** @type {Set<keyof ModuleKinds>} */
HtmlModule.KINDS = new Set([...NormalModule.KINDS, "html"]);

module.exports = HtmlModule;
