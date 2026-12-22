"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("Test", ({ compilation }) => {
				expect(compilation.chunkTemplate.outputOptions).toBe(
					compilation.options.output
				);
				expect(compilation.moduleTemplates.javascript.runtimeTemplate).toBe(
					compilation.runtimeTemplate
				);
			});
		}
	]
};
