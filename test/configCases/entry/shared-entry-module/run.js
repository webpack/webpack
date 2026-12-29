"use strict";

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const vm = require("vm");
const builds = require("./builds");

/** @import { Build } from "./builds.js" */
/** @typedef {{ increment: () => void, value: number, load: () => Promise<Library> }} Library */
/** @typedef {{ log: string[], exports: Record<string, string[]>, live: number[][] }} Result */

const page = /** @type {typeof global & { log: string[] }} */ (global);

/**
 * @param {Build} build the build
 * @param {string} directory its output directory
 * @returns {void}
 */
const loadPage = (build, directory) => {
	/** @type {vm.Context & { self?: vm.Context }} */
	const context = vm.createContext({ log: page.log });
	context.self = context;
	for (const name of ["runtime", "leaf", ...build.load]) {
		const file = path.join(directory, `${name}.js`);
		if (!fs.existsSync(file)) continue;
		vm.runInContext(fs.readFileSync(file, "utf8"), context);
	}
};

/**
 * @param {Build} build the build
 * @returns {Promise<Result>} what running its entries gave
 */
const run = async (build) => {
	const directory = path.join(process.argv[2], build.name);
	page.log = [];
	/** @type {Record<string, Library>} */
	const libraries = {};
	if (build.format === "web") {
		loadPage(build, directory);
	} else {
		for (const name of build.load) {
			const file = path.join(directory, `${name}.js`);
			libraries[name] =
				build.format === "esm"
					? await import(pathToFileURL(file).toString())
					: require(file);
			if (build.format !== "async-node") continue;
			// Emitted once no chunk is being read; the immediate keeps the loop alive.
			await new Promise((resolve) => {
				process.once("beforeExit", () => setImmediate(resolve));
			});
		}
	}
	/** @type {Result} */
	const result = { log: [...page.log], exports: {}, live: [] };
	for (const name of Object.keys(build.exports || {})) {
		// An ES module also exports what loads its chunk, under a reserved prefix.
		result.exports[name] = Object.keys(libraries[name])
			.filter((key) => !key.startsWith("__webpack_"))
			.sort();
	}
	const live = build.live || [];
	const values = () => live.map((name) => libraries[name].value);
	if (live.length > 0) {
		result.live.push(values());
		for (const name of live) {
			libraries[name].increment();
			result.live.push(values());
		}
	}
	return result;
};

(async () => {
	/** @type {Record<string, Result | string>} */
	const results = {};
	for (const build of builds) {
		try {
			results[build.name] = await run(build);
		} catch (err) {
			results[build.name] = /** @type {Error} */ (err).message;
		}
	}
	process.stdout.write(JSON.stringify(results));
})();
