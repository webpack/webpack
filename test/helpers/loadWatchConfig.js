"use strict";

const fs = require("fs");
const path = require("path");

/** @import { ConfigModule } from "./prepareOptions.js" */

const casesDirectory = `${path.join(__dirname, "../watchCases")}${path.sep}`;

/**
 * A module's exports. The loader only caches and hands them on, so they stay
 * opaque here.
 * @typedef {{ readonly __moduleExports?: never }} ModuleExports
 */
/** @typedef {{ exports: ModuleExports }} FixtureModule */
/** @typedef {(require: NodeRequire, module: FixtureModule, exports: ModuleExports, filename: string, directory: string) => void} ModuleFunction */

/**
 * Re-evaluates fixture modules while sharing webpack and the watch-step helper.
 * @param {string} filename configuration path
 * @param {string=} fixturesDirectory the directory whose modules are evaluated afresh, `watchCases/` by default
 * @returns {ConfigModule} independent configuration
 */
const loadWatchConfig = (filename, fixturesDirectory = casesDirectory) => {
	/** @type {Map<string, FixtureModule>} */
	const modules = new Map();
	/**
	 * @param {string} filename resolved module path
	 * @returns {ModuleExports} module exports
	 */
	const load = (filename) => {
		if (!filename.startsWith(fixturesDirectory)) return require(filename);
		const cached = modules.get(filename);
		if (cached) return cached.exports;
		/** @type {FixtureModule} */
		const module = { exports: {} };
		modules.set(filename, module);
		const source = fs.readFileSync(filename, "utf8");
		if (filename.endsWith(".json")) {
			module.exports = JSON.parse(source);
		} else {
			/**
			 * @param {string} request module request
			 * @param {{ paths?: string[] }=} options resolution options
			 * @returns {string} resolved module path
			 */
			const resolve = (request, options) =>
				require.resolve(request, {
					paths: [path.dirname(filename)],
					...options
				});
			const localRequire = Object.assign(
				(/** @type {string} */ request) => load(resolve(request)),
				require,
				{ resolve: Object.assign(resolve, require.resolve) }
			);
			// Keep functions in Jest's realm for webpack's instanceof checks.
			const evaluate = /** @type {ModuleFunction} */ (
				// eslint-disable-next-line no-new-func
				new Function(
					"require",
					"module",
					"exports",
					"__filename",
					"__dirname",
					`${source}\n//# sourceURL=${filename}`
				)
			);
			evaluate.call(
				module.exports,
				localRequire,
				module,
				module.exports,
				filename,
				path.dirname(filename)
			);
		}
		return module.exports;
	};
	return /** @type {ConfigModule} */ (load(filename));
};

module.exports = loadWatchConfig;
