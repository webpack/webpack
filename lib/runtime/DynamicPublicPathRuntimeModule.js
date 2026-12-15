/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Vanshika Yadav @vanshikayadav6153-ai
*/

"use strict";

const RuntimeGlobals = require("./RuntimeGlobals");
const RuntimeModule = require("./RuntimeModule");

/** @import { Attached } from "./RuntimeModule.js" */

class DynamicPublicPathRuntimeModule extends RuntimeModule {
	/**
	 * @returns {boolean} true, if the runtime module should get its own scope
	 */
	shouldIsolate() {
		return false;
	}

	constructor() {
		super("dynamicPublicPath", RuntimeModule.STAGE_BASIC);
	}

	/**
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * @this {Attached<DynamicPublicPathRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		return `${RuntimeGlobals.dynamicPublicPath} = function(path) { return path; };`;
	}
}

module.exports = DynamicPublicPathRuntimeModule;
