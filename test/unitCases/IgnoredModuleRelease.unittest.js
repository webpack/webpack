"use strict";

require("../helpers/warmup-webpack");
// Loaded before any build: a parser loaded inside one keeps it through its
// sentinel error's stack, which is not what this test is about.
// eslint-disable-next-line no-unused-expressions
require("../../lib/css/syntax").parser;

const fs = require("fs");
const os = require("os");
const path = require("path");

// Bun's collector scans the stack conservatively, so it does not promise to
// clear a `WeakRef` on demand; V8, under Node.js and Deno, does.
const isV8 = !process.versions.bun;

/** @import { Compilation, Configuration } from "../../" */

/**
 * @param {WeakRef<Compilation>} ref the compilation to wait for
 * @returns {Promise<boolean>} whether it was collected within ten collections
 */
const collected = async (ref) => {
	for (let round = 0; round < 10; round++) {
		// A `WeakRef` keeps its target alive until the job that made or read it ends.
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setImmediate(resolve);
			})
		);
		/** @type {() => void} */ (global.gc)();
		if (ref.deref() === undefined) return true;
	}
	return false;
};

/**
 * @param {Record<string, string>} files the sources, by file name
 * @param {(directory: string) => Configuration} configure the build's options
 * @returns {Promise<WeakRef<Compilation>>} the build's compilation, once its compiler closed
 */
const build = async (files, configure) => {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ignored-release-"));
	for (const [name, content] of Object.entries(files)) {
		fs.writeFileSync(path.join(directory, name), content);
	}
	const webpack = require("../../");

	/** @type {WeakRef<Compilation> | undefined} */
	let ref;
	try {
		await /** @type {Promise<void>} */ (
			new Promise((resolve, reject) => {
				const compiler = webpack({
					mode: "development",
					devtool: false,
					context: directory,
					output: { path: path.join(directory, "dist") },
					infrastructureLogging: { level: "none" },
					...configure(directory)
				});
				compiler.hooks.thisCompilation.tap("Test", (compilation) => {
					ref = new WeakRef(compilation);
				});
				compiler.run((err, stats) => {
					compiler.close((closeErr) => {
						const error =
							err ||
							closeErr ||
							(stats && stats.hasErrors() ? new Error(stats.toString()) : null);
						if (error) reject(error);
						else resolve();
					});
				});
			})
		);
	} finally {
		fs.rmSync(directory, { recursive: true, force: true });
	}
	return /** @type {WeakRef<Compilation>} */ (ref);
};

describe("ignored modules", () => {
	(isV8 ? it : it.skip)(
		"an ignored CSS url() keeps no compilation once its build is done",
		async () => {
			const ref = await build(
				{
					"index.js": 'import "./style.css";\n',
					"style.css": 'a { background: url("./ignored.png"); }\n'
				},
				(directory) => ({
					entry: "./index.js",
					experiments: { css: true },
					resolve: { alias: { [path.join(directory, "ignored.png")]: false } }
				})
			);
			expect(await collected(ref)).toBe(true);
		}
	);
});
