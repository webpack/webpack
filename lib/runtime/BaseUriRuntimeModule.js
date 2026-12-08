/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Ivan Kopeykin @vankop
*/

"use strict";

const RuntimeGlobals = require("./RuntimeGlobals");
const RuntimeModule = require("./RuntimeModule");
const { renderBaseUri } = require("./baseUri");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Compilation from "../Compilation.js" */
/** @import { EntryOptions } from "../graph/Entrypoint.js" */

class BaseUriRuntimeModule extends RuntimeModule {
	constructor() {
		super("base uri", RuntimeModule.STAGE_ATTACH);
	}

	/**
	 * Returns true, if the runtime module should get it's own scope.
	 * When false, `generate()` must emit complete statements ending with `;`
	 * so a following runtime IIFE is not parsed as a call (ASI).
	 * @returns {boolean} true, if the runtime module should get it's own scope
	 */
	shouldIsolate() {
		return false;
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @returns {string | null} runtime code
	 */
	generate() {
		const chunk = /** @type {Chunk} */ (this.chunk);
		const options =
			/** @type {EntryOptions} */
			(chunk.getEntryOptions());
		const compilation = /** @type {Compilation} */ (this.compilation);
		const { runtimeTemplate } = compilation;
		const outputOptions = compilation.options.output;
		// A classic worker is a script, where `import.meta` does not parse, but its
		// `location` is its own url.
		const chunkUrl = options.classicWorker
			? "location.href"
			: `${outputOptions.importMetaName}.url`;
		// Module output knows its own url, so without an entry `baseUri` the output
		// root beside the chunk is the base, as the ESM chunk loader would set it.
		if (options.baseUri === undefined) {
			return runtimeTemplate.isModule()
				? `${RuntimeGlobals.baseURI} = new URL(${JSON.stringify(
						runtimeTemplate.chunkRootOutputDir(chunk, true)
					)}, ${chunkUrl});`
				: `${RuntimeGlobals.baseURI} = undefined;`;
		}
		// Chunk loading is off here, so no loader has named a base for a relative one to be
		// read against. Module output carries its own url; anything else has none to offer.
		if (!runtimeTemplate.isModule()) {
			return `${RuntimeGlobals.baseURI} = ${JSON.stringify(options.baseUri)};`;
		}
		return renderBaseUri(options.baseUri, chunkUrl);
	}
}

module.exports = BaseUriRuntimeModule;
