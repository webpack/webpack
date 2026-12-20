"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const os = require("os");
const path = require("path");

// Bun's collector scans the stack conservatively, so it does not promise to
// clear a `WeakRef` on demand; V8, under Node.js and Deno, does.
const isV8 = !process.versions.bun;

/** @import { Compilation } from "../../" */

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

describe("loadLoader", () => {
	(isV8 ? it : it.skip)(
		"keeps no compilation once an ES module loader ran",
		async () => {
			const directory = fs.mkdtempSync(path.join(os.tmpdir(), "load-loader-"));
			fs.writeFileSync(path.join(directory, "index.js"), "export default 1;\n");
			fs.writeFileSync(
				path.join(directory, "loader.mjs"),
				"export default function loader(source) { return source; }\n"
			);
			const webpack = require("../../");

			/** @type {WeakRef<Compilation> | undefined} */
			let ref;
			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					const compiler = webpack({
						mode: "development",
						devtool: false,
						context: directory,
						entry: "./index.js",
						module: {
							rules: [
								{
									test: /index\.js$/,
									loader: path.join(directory, "loader.mjs")
								}
							]
						},
						output: { path: path.join(directory, "dist") },
						infrastructureLogging: { level: "none" }
					});
					compiler.hooks.thisCompilation.tap("Test", (compilation) => {
						ref = new WeakRef(compilation);
					});
					compiler.run((err, stats) => {
						const buildErr =
							err ||
							(stats && stats.hasErrors()
								? new Error(stats.toString({ all: false, errors: true }))
								: undefined);
						compiler.close((closeErr) =>
							buildErr || closeErr ? reject(buildErr || closeErr) : resolve()
						);
					});
				})
			);
			fs.rmSync(directory, { recursive: true, force: true });
			expect(await collected(/** @type {WeakRef<Compilation>} */ (ref))).toBe(
				true
			);
		}
	);
});
