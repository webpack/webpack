/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const memoize = require("../util/memoize");
const { pathToFileURL } = require("../util/path");

const getLoaderLoadingError = memoize(() =>
	require("../errors/LoaderLoadingError")
);

/**
 * @import {
 * 	LoaderDefinition,
 * 	LoaderModule,
 * 	LoaderObject,
 * 	RawLoaderDefinition
 * } from "./LoaderRunner.js"
 */

/** @typedef {LoaderDefinition | RawLoaderDefinition | LoaderModule} LoadedLoader */

/**
 * Lazily-compiled dynamic `import()`. Built on first use so this file still
 * parses on Node versions without native `import()` (<13.2), then reused.
 * @type {((url: URL) => Promise<LoadedLoader>) | undefined}
 */
let importModule;

/**
 * Compiles the dynamic `import()` in a scope of its own: a direct `eval` keeps
 * every variable of the function it runs in, so inside `loadLoader` the first
 * call's `callback`, and through it a whole compilation, would live forever.
 * @returns {(url: URL) => Promise<LoadedLoader>} the dynamic `import()`
 */
const createImportModule = () =>
	// `eval` defers parsing `import()` to runtime, so this file stays
	// loadable on Node versions that can't parse it (<13.2).
	// eslint-disable-next-line no-eval
	eval("(url) => import(url)");

/**
 * @template OptionsType
 * @param {LoaderObject<OptionsType>} loader the loader to load into
 * @param {LoadedLoader} module the loaded module
 * @param {(err?: Error) => void} callback callback
 * @returns {void}
 */
function handleResult(loader, module, callback) {
	if (typeof module !== "function" && typeof module !== "object") {
		return callback(
			new (getLoaderLoadingError())(
				`Module '${loader.path}' is not a loader (export function or es6 module)`
			)
		);
	}

	loader.normal = typeof module === "function" ? module : module.default;
	loader.pitch = module.pitch;
	loader.raw = module.raw;

	if (
		typeof loader.normal !== "function" &&
		typeof loader.pitch !== "function"
	) {
		return callback(
			new (getLoaderLoadingError())(
				`Module '${loader.path}' is not a loader (must have normal or pitch function)`
			)
		);
	}
	callback();
}

/**
 * @template OptionsType
 * @param {LoaderObject<OptionsType>} loader the loader to load
 * @param {(err?: Error) => void} callback callback
 * @returns {void}
 */
function loadLoader(loader, callback) {
	if (loader.type === "module") {
		try {
			if (importModule === undefined) importModule = createImportModule();

			importModule(pathToFileURL(loader.path)).then((module) => {
				handleResult(loader, module, callback);
			}, callback);
		} catch (err) {
			callback(/** @type {Error} */ (err));
		}
		return;
	}

	/** @type {LoadedLoader} */
	let loadedModule;
	try {
		loadedModule = require(loader.path);
	} catch (err) {
		// node can choke on require when the FD limit is hit; defer to recover.
		if (
			err instanceof Error &&
			/** @type {NodeJS.ErrnoException} */ (err).code === "EMFILE"
		) {
			setImmediate(loadLoader, loader, callback);
			return;
		}
		return callback(/** @type {Error} */ (err));
	}

	return handleResult(loader, loadedModule, callback);
}

module.exports = loadLoader;
