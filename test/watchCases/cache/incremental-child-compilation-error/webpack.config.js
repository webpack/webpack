"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

// A child compilation that fails, as on a broken template, and then recovers
// leaves the parent graph as a fresh build makes it.
class ChildInMake {
	/**
	 * @param {Compiler} compiler compiler
	 */
	apply(compiler) {
		const { EntryPlugin } = compiler.webpack;
		compiler.hooks.make.tapAsync("ChildInMake", (compilation, callback) => {
			compilation
				.createChildCompiler("child", { filename: "child.js" }, [
					new EntryPlugin(compiler.context, "./child.js", "child")
				])
				.runAsChild((err) => callback(err));
		});
	}
}

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { concatenateModules: false },
	plugins: [new ChildInMake()]
};
