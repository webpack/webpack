"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		/**
		 * @param {Compiler} compiler the compiler
		 */
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap("Test", (nmf) => {
				nmf.hooks.parser.for("javascript/esm").tap("Test", (parser) => {
					// as a parser written before parsers said how they read
					parser.readsText = () => undefined;
				});
			});
		}
	]
};
