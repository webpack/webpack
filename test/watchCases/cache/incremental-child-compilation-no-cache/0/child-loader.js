/** @import { Compilation, Compiler, LoaderDefinition } from "../../../../../" */

/** @type {LoaderDefinition} */
module.exports = function childLoader(source) {
	const callback = this.async();
	const compiler = /** @type {Compiler} */ (this._compiler);
	const compilation = /** @type {Compilation} */ (this._compilation);
	compilation
		.createChildCompiler("loader-child", { filename: "loader-child.js" }, [
			new compiler.webpack.EntryPlugin(
				this.context,
				"./child-entry.js",
				"loader-child"
			)
		])
		.runAsChild((err) => callback(err, source));
};
