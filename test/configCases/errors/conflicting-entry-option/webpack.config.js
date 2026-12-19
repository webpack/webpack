"use strict";

/** @import { Configuration, Compiler } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: {
		main: {
			import: "./index.js",
			filename: "a.js"
		}
	},
	plugins: [
		/**
		 * Adds a second import to `main` with another filename.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			new compiler.webpack.EntryPlugin(compiler.context, "./index.js", {
				name: "main",
				filename: "b.js"
			}).apply(compiler);
		}
	]
};
