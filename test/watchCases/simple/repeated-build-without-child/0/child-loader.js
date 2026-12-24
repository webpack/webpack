"use strict";

/** @import { Compilation } from "../../../../../" */

/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function childLoader(source) {
	const callback = this.async();
	const compilation = /** @type {Compilation} */ (this._compilation);
	compilation
		.createChildCompiler("child", { filename: "child.js" })
		.runAsChild((err) => callback(err, source));
};
