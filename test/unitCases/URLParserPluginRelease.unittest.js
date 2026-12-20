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

describe("URLParserPlugin", () => {
	(isV8 ? it : it.skip)(
		"keeps no compilation once its build is done",
		async () => {
			const directory = fs.mkdtempSync(path.join(os.tmpdir(), "url-release-"));
			fs.writeFileSync(
				path.join(directory, "index.js"),
				'export default new URL("./file.txt", import.meta.url);\n'
			);
			fs.writeFileSync(path.join(directory, "file.txt"), "text\n");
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
						output: { path: path.join(directory, "dist") },
						infrastructureLogging: { level: "none" }
					});
					compiler.hooks.thisCompilation.tap("Test", (compilation) => {
						ref = new WeakRef(compilation);
					});
					compiler.run((err) => {
						compiler.close((closeErr) =>
							err || closeErr ? reject(err || closeErr) : resolve()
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
