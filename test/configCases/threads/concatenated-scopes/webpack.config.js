"use strict";

const {
	dependencies: { ConstDependency }
} = require("../../../../");
const JavascriptParser = require("../../../../lib/javascript/JavascriptParser");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "production",
	optimization: {
		concatenateModules: true,
		minimize: false
	},
	experiments: {
		threads: {
			max: 1
		}
	},
	plugins: [
		// a plugin's texts that are no expression on their own, read together
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap("Test", (factory) => {
				factory.hooks.parser.for("javascript/auto").tap("Test", (parser) => {
					parser.hooks.expression
						.for("MATCHER")
						.tap({ name: "Test", path: true }, (path, node) => {
							const [start, end] = path.range(node);
							const { module } = parser.state;
							module.addPresentationalDependency(
								new ConstDependency("(function () {} / 2, ", start)
							);
							module.addPresentationalDependency(
								new ConstDependency("/^c$/)", [start, end])
							);
							return true;
						});
				});
			});
		},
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
