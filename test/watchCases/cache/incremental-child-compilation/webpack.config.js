"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

// A child compilation runs in `make`, as html-webpack-plugin's does, and reads
// a file and a package the parent imports too.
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
