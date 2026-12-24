"use strict";

const {
	evaluateToString
} = require("../../../../lib/javascript/JavascriptParserHelpers");

/** @import Compiler from "../../../../lib/Compiler.js" */
/** @import JavascriptParser from "../../../../lib/javascript/JavascriptParser.js" */

const PLUGIN_NAME = "TypeofPlugin";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "production",
	target: "node",
	optimization: { concatenateModules: false, minimize: false },
	plugins: [
		/**
		 * Answers `typeof` as a plugin outside webpack does, from the node.
		 * @param {Compiler} compiler the compiler
		 * @returns {void}
		 */
		(compiler) => {
			compiler.hooks.compilation.tap(
				PLUGIN_NAME,
				(compilation, { normalModuleFactory }) => {
					normalModuleFactory.hooks.parser
						.for("javascript/auto")
						.tap(PLUGIN_NAME, (parser) => {
							/** @type {JavascriptParser} */ (parser).hooks.evaluateTypeof
								.for("PLUGIN_TEXT")
								.tap(PLUGIN_NAME, (expression) => {
									expect(expression.operator).toBe("typeof");
									expect(expression.argument.type).toBe("Identifier");
									return evaluateToString("string")(expression);
								});
						});
				}
			);
		}
	]
};
