"use strict";

require("./helpers/warmup-webpack");

const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("..");

/** @import { InputFileSystem, OutputFileSystem, Stats } from ".." */

describe("Code generation", () => {
	it("should resolve code generation dependencies in a ring with linear work", async () => {
		const size = 32;
		/** @type {Record<string, string>} */
		const files = { "/src/index.js": 'import "./0.module.css";' };
		for (let i = 0; i < size; i++) {
			const next = (i + 1) % size;
			files[`/src/${i}.module.css`] =
				`@value v${next} from "./${next}.module.css";\n@value v${i}: 1px;`;
		}
		const compiler = webpack({
			context: "/src",
			entry: "./index.js",
			mode: "development",
			experiments: { css: true },
			module: { rules: [{ test: /\.module\.css$/, type: "css/module" }] },
			output: { path: "/dist" }
		});
		compiler.inputFileSystem = /** @type {InputFileSystem} */ (
			createFsFromVolume(Volume.fromJSON(files))
		);
		compiler.outputFileSystem = /** @type {OutputFileSystem} */ (
			createFsFromVolume(new Volume())
		);
		let calls = 0;
		compiler.hooks.compilation.tap("Test", (compilation) => {
			const { moduleGraph } = compilation;
			compilation.hooks.beforeCodeGeneration.tap("Test", () => {
				const getModule = jest.spyOn(moduleGraph, "getModule");
				compilation.hooks.afterCodeGeneration.tap("Test", () => {
					calls = getModule.mock.calls.length;
					getModule.mockRestore();
				});
			});
		});
		const stats = await new Promise((resolve, reject) => {
			compiler.run((err, result) => {
				compiler.close((closeErr) => {
					if (err || closeErr) reject(err || closeErr);
					else resolve(result);
				});
			});
		});
		expect(/** @type {Stats} */ (stats).hasErrors()).toBe(false);
		expect(calls).toBeGreaterThanOrEqual(size);
		expect(calls).toBeLessThan(size * 10);
	});
});
