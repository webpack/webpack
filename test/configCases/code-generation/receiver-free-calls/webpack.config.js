"use strict";

/** @import { Configuration } from "../../../../" */

const PLUGIN_NAME = "NestedParsePlugin";

/**
 * Parses other source on reading `void "nested parse"`, as a plugin may.
 * @param {import("../../../../").Compiler} compiler the compiler
 * @returns {void}
 */
const nestedParse = (compiler) => {
	compiler.hooks.compilation.tap(
		PLUGIN_NAME,
		(compilation, { normalModuleFactory }) => {
			normalModuleFactory.hooks.parser
				.for("javascript/auto")
				.tap(PLUGIN_NAME, (parser) => {
					parser.hooks.statement.tap(PLUGIN_NAME, (statement) => {
						if (
							statement.type === "ExpressionStatement" &&
							statement.expression.type === "UnaryExpression" &&
							statement.expression.argument.type === "Literal" &&
							statement.expression.argument.value === "nested parse"
						) {
							parser.parse("1;", parser.state);
						}
					});
				});
		}
	);
};

/**
 * @param {boolean} concatenateModules whether modules are concatenated
 * @returns {Configuration} the configuration
 */
const config = (concatenateModules) => ({
	mode: "production",
	optimization: {
		minimize: false,
		concatenateModules
	},
	plugins: [nestedParse]
});

/** @type {Configuration[]} */
module.exports = [config(false), config(true)];
