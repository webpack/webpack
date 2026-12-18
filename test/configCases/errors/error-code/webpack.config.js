"use strict";

/** @import { Configuration, Compiler } from "../../../../" */

const PLUGIN_NAME = "ErrorCodePlugin";

// Made outside any build: until its `stack` is read, an error keeps the frames
// it was made in, which would hold the build that made it past a rebuild
const cause = /** @type {Error & { code?: string }} */ (
	new Error("file is missing")
);
cause.code = "ENOENT";

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		/**
		 * Adds a module warning with a plugin's own code.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			const { WebpackError } = compiler.webpack;
			compiler.hooks.normalModuleFactory.tap(PLUGIN_NAME, (factory) => {
				factory.hooks.parser
					.for("javascript/auto")
					.tap(PLUGIN_NAME, (parser) => {
						parser.hooks.program.tap(PLUGIN_NAME, () => {
							if (!/index\.js$/.test(parser.state.module.resource)) return;
							const warning = new WebpackError(
								"a warning with a plugin's code"
							);
							warning.code = "MY_PLUGIN_CODE";
							// Node.js 10 has no `cause` option
							warning.cause = cause;
							parser.state.module.addWarning(warning);
						});
					});
			});
		}
	]
};
