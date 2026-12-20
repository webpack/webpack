"use strict";

const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("Test", ({ compilation }) => {
				const dir = path.resolve(__dirname, "dir");
				expect(compilation.fileDependencies).toContain(
					path.join(dir, "shared.js")
				);
				expect(compilation.missingDependencies).toContain(
					path.join(dir, "missing.js")
				);
				// every module gets its own error, not one shared object
				const errors = compilation.warnings.map(
					(warning) => /** @type {Error & { error?: Error }} */ (warning).error
				);
				expect(new Set(errors).size).toBe(3);
			});
		}
	]
};
