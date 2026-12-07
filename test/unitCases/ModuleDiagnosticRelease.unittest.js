"use strict";

// cspell:ignore evals

require("../helpers/warmup-webpack");

const fs = require("fs");
const os = require("os");
const path = require("path");

// Bun's collector scans the stack conservatively, so it does not promise to
// collect an object on demand. Deno keeps an error's call sites on the error
// (`deno_core::call_site_evals`) after its stack is formatted.
const releasesStackFrames = !process.versions.bun && !process.versions.deno;

/** @import { Compilation, Compiler } from "../../" */

// A finalizer, unlike `WeakRef#deref()`, never keeps its target alive: Deno
// keeps a target read through a `WeakRef` beyond the job that read it. A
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
 * @returns {Promise<number>} how many warnings the build reported
 */
const run = (compiler) =>
	new Promise((resolve, reject) => {
		compiler.run((err, stats) => {
			if (err) return reject(err);
			resolve(
				/** @type {NonNullable<typeof stats>} */ (stats).compilation.warnings
					.length
			);
		});
	});

describe("Module diagnostics", () => {
	(releasesStackFrames ? it : it.skip)(
		"keep no earlier build once a rebuild reuses the module",
		async () => {
			const directory = fs.mkdtempSync(
				path.join(os.tmpdir(), "diagnostic-release-")
			);
			const files = {
				"index.js": 'import "./style.css";\n',
				"style.css": '@import "./c.css";\n@import "./b.css";\n',
				"a.css": "a { color: red; }\n",
				"b.css": 'b { color: blue; }\n@import "./a.css";\n',
				"c.css": 'c { color: red; }\n@import "./a.css";\n@import "./b.css";\n'
			};
			// an `@import` after a rule is a parser warning stored on the module
			// an hour old, so the rebuild trusts their timestamps and reuses the modules
			const time = new Date(Date.now() - 3600000);
			for (const [name, content] of Object.entries(files)) {
				fs.writeFileSync(path.join(directory, name), content);
				fs.utimesSync(path.join(directory, name), time, time);
			}
			const webpack = require("../../");

			/** @type {{ freed: Promise<true> }[]} */
			const watched = [];
			const compiler = webpack({
				mode: "development",
				devtool: false,
				target: "web",
				context: directory,
				entry: "./index.js",
				experiments: { css: true },
				output: { path: path.join(directory, "dist") },
				infrastructureLogging: { level: "none" }
			});
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				watched.push(watchFree(compilation));
			});
			try {
				expect(await run(compiler)).toBeGreaterThan(0);
				// the rebuild takes the module and its warning from the memory cache
				expect(await run(compiler)).toBeGreaterThan(0);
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

	it("stores a diagnostic that wraps itself", () => {
		const { Module } = require("../../");

		const module = new Module("javascript/auto");
		/** @type {Error & { error?: Error }} */
		const error = new Error("wraps itself");
		error.error = error;
		module.addWarning(error);
		module.addError(error);
		expect(module.getWarnings()).toEqual([error]);
		expect(module.getErrors()).toEqual([error]);
	});

	it("stores a diagnostic whose stack getter throws", () => {
		const { Module } = require("../../");

		const module = new Module("javascript/auto");
		const error = new Error("stack throws");
		Object.defineProperty(error, "stack", {
			get() {
				throw new Error("no stack");
			}
		});
		module.addWarning(error);
		module.addError(error);
		expect(module.getWarnings()).toEqual([error]);
		expect(module.getErrors()).toEqual([error]);
	});
});
