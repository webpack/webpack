"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

// A `beforeAdd` tap of the build queue rejects only the first attempt to build
// `shared.js`; the next importer builds it, so both entries must get it.
class RejectFirstAdd {
	/**
	 * @param {Compiler} compiler compiler
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap("RejectFirstAdd", (compilation) => {
			let rejected = false;
			compilation.buildQueue.hooks.beforeAdd.tap("RejectFirstAdd", (module) => {
				if (rejected || !/shared\.js$/.test(module.identifier())) return;
				rejected = true;
				throw new Error("the beforeAdd tap failed once");
			});
		});
	}
}

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: { a: "./a.js", b: "./b.js" },
	output: { filename: "[name].js" },
	plugins: [new RejectFirstAdd()]
};
