"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const os = require("os");
const path = require("path");

// Bun's collector scans the stack conservatively, so it does not promise to
// collect an object on demand.
const collectsOnDemand = !process.versions.bun;

/** @import { Compilation, Compiler } from "../../" */

// A finalizer, unlike `WeakRef#deref()`, never keeps its target alive. A
// registry that is itself collected never calls back, so it lives here.
/** @type {FinalizationRegistry<() => void>} */
const registry = new FinalizationRegistry((resolve) => resolve());

/**
 * Built apart from the compilation, so the callback's scope cannot keep it.
 * @returns {{ freed: Promise<true>, onFree: () => void }} a promise and the callback that settles it
 */
const createWatch = () => {
	/** @type {() => void} */
	let onFree = () => {};
	/** @type {Promise<true>} */
	const freed = new Promise((resolve) => {
		onFree = () => resolve(true);
	});
	return { freed, onFree };
};

/**
 * @param {Compilation} compilation the compilation to watch
 * @returns {{ freed: Promise<true> }} settled once it is collected
 */
const watchFree = (compilation) => {
	const { freed, onFree } = createWatch();
	registry.register(compilation, onFree);
	return { freed };
};

/**
 * @param {{ freed: Promise<true> }} watched what `watchFree` returned
 * @returns {Promise<boolean>} whether it was collected within ten collections
 */
const collected = async ({ freed }) => {
	for (let round = 0; round < 10; round++) {
		/** @type {() => void} */ (global.gc)();
		// the finalizer runs in a later task, so give it 50ms before collecting again
		const result = await Promise.race([
			freed,
			new Promise((resolve) => {
				setTimeout(() => resolve(false), 50);
			})
		]);
		if (result) return true;
	}
	return false;
};

/**
 * @param {Compiler} compiler the compiler to run
 * @returns {Promise<void>} resolves once the build ran without errors
 */
const run = (compiler) =>
	new Promise((resolve, reject) => {
		compiler.run((err, stats) => {
			if (err) return reject(err);
			if (/** @type {NonNullable<typeof stats>} */ (stats).hasErrors()) {
				return reject(
					new Error(
						/** @type {NonNullable<typeof stats>} */ (stats).toString({
							all: false,
							errors: true
						})
					)
				);
			}
			resolve();
		});
	});

describe("ConcatenatedModule", () => {
	(collectsOnDemand ? it : it.skip)(
		"keeps no earlier build through a root module a rebuild leaves out",
		async () => {
			const directory = fs.mkdtempSync(
				path.join(os.tmpdir(), "concatenated-release-")
			);
			const files = {
				"a.js": "export default 1;\n",
				"b.js": 'import c from "./c.js";\nconsole.log(c);\n',
				// a value only known at run time, so `b.js` concatenates `c.js`
				"c.js": "export default Math.random();\n"
			};
			for (const [name, content] of Object.entries(files)) {
				fs.writeFileSync(path.join(directory, name), content);
			}
			const webpack = require("../../");

			let entry = "./b.js";
			/** @type {{ freed: Promise<true> }[]} */
			const watched = [];
			const compiler = webpack({
				mode: "production",
				devtool: false,
				context: directory,
				// `b.js` is the root of a concatenation the second build no longer needs
				entry: () => entry,
				cache: { type: "memory" },
				optimization: { concatenateModules: true, minimize: false },
				output: { path: path.join(directory, "dist") },
				infrastructureLogging: { level: "none" }
			});
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				watched.push(watchFree(compilation));
			});
			try {
				await run(compiler);
				entry = "./a.js";
				await run(compiler);
				expect(await collected(watched[0])).toBe(true);
			} finally {
				await /** @type {Promise<void>} */ (
					new Promise((resolve) => {
						compiler.close(() => resolve());
					})
				);
				fs.rmSync(directory, { recursive: true, force: true });
			}
		}
	);
});
