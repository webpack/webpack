"use strict";

const { DefinePlugin } = require("../../../../");
const JavascriptParser = require("../../../../lib/javascript/JavascriptParser");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: false,
	optimization: {
		concatenateModules: true,
		minimize: false
	},
	plugins: [
		new DefinePlugin({
			DEFINED_MEMBER: "Math.max",
			DEFINED_STRING: JSON.stringify('it\'s "quoted"'),
			DEFINED_NUMBER: "1.5e3",
			DEFINED_TYPEOF: "typeof Math",
			DEFINED_COMMENT: "/* one */ 1",
			DEFINED_LINE_COMMENT: "1 // one\n",
			DEFINED_SPREAD: "[...[1, 2]]",
			DEFINED_DIVISION: "4 / 2",
			DEFINED_REGEXP: "/^a[/]b\\/c$/i",
			DEFINED_TYPEOF_REGEXP: "typeof /a/",
			DEFINED_NAME_DIVISION: "Math.PI / Math.PI",
			DEFINED_TEMPLATE: "String.raw`a\\b`",
			DEFINED_OBJECT: "{ a: 1 }",
			DEFINED_FUNCTION: "function () { return 1; }",
			DEFINED_ARROW: "() => 1",
			DEFINED_ARROW_PARAMETER: "x => x",
			DEFINED_NAME_BEFORE_COLON: "Math ? Math : 1",
			DEFINED_ESCAPE: '"\\u0041"',
			DEFINED_ARROW_PARAMETERS: "(a, b) => (a + b)",
			DEFINED_ARROW_BLOCK: "(a) => { return a * 2; }",
			DEFINED_ARROW_NAME_BLOCK: "a => { return a * 3; }",
			DEFINED_FUNCTION_PARAMETER: "function (a) { return a; }",
			DEFINED_METHODS:
				"{ f(a) { return a; }, get g() { return Math.max(1, 2); }, set g(value) {} }",
			DEFINED_CLASS: "null || class {}",
			DEFINED_ARRAY: "[1, Math.max, 2]",
			DEFINED_LABEL_BODY: "function () { a: for (;;) break a; return 1; }",
			DEFINED_DECLARING_BODY: "() => { const sheet = 1; return sheet; }",
			DEFINED_SLASH_AFTER_BRACE: "function () {} / 2"
		}),
		// no inner module's code is parsed again for its scopes
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				const parseScopes = JavascriptParser._parseScopes;
				let parses = 0;
				compilation.hooks.beforeCodeGeneration.tap("Test", () => {
					JavascriptParser._parseScopes = (code, options, customParse) => {
						parses++;
						return parseScopes(code, options, customParse);
					};
				});
				compilation.hooks.afterCodeGeneration.tap("Test", () => {
					JavascriptParser._parseScopes = parseScopes;
					if (parses > 0) {
						compilation.errors.push(
							new Error(`${parses} inner modules were parsed again`)
						);
					}
				});
			});
		}
	]
};
