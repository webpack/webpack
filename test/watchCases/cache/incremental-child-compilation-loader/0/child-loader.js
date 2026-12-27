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
		.runAsChild((err, entries, childCompilation) => {
			if (err || !childCompilation) return callback(err);
			// as mini-css-extract-plugin does, so a cached module keeps both
			for (const asset of childCompilation.getAssets()) {
				this.emitFile(asset.name, asset.source.buffer(), undefined, asset.info);
			}
			for (const file of childCompilation.fileDependencies) {
				this.addDependency(file);
			}
			callback(null, source);
		});
};
