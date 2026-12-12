"use strict";

const Source = require("webpack-sources").Source;
const Compilation = require("../../../../").Compilation;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		(compiler) => {
			/** @type {Record<string, boolean>} */
			const files = {};
			compiler.hooks.assetEmitted.tap(
				"Test",
				(file, { content, source, outputPath, compilation, targetPath }) => {
					expect(Buffer.isBuffer(content)).toBe(true);
					expect(source).toBeInstanceOf(Source);
					expect(typeof outputPath).toBe("string");
					expect(typeof targetPath).toBe("string");
					expect(compilation).toBeInstanceOf(Compilation);
					// a minimizer extracts comments into `*.LICENSE.txt` beside a bundle
					if (!file.endsWith(".LICENSE.txt")) files[file] = true;
				}
			);
			compiler.hooks.afterEmit.tap("Test", () => {
				expect(files).toMatchInlineSnapshot(`
			Object {
			  "93.bundle0.js": true,
			  "bundle0.js": true,
			}
		`);
			});
		}
	]
};
