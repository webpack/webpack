"use strict";

const {
	dependencies: { ConstDependency }
} = require("../../../../");
const JavascriptParser = require("../../../../lib/javascript/JavascriptParser");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "production",
	target: "node",
	output: {
		module: true,
		chunkFormat: "module",
		filename: "bundle0.mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	optimization: {
		concatenateModules: { crossChunkImports: "always" },
		minimize: false,
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /[\\/]shared[\\/]/,
					name: "shared",
					chunks: "async",
					minChunks: 2,
					minSize: 0,
					enforce: true
				}
			}
		}
	},
	plugins: [
		// a block at a statement's start, which no scan or parse of the text
		// alone reads, so the module is parsed again
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap("Test", (factory) => {
				factory.hooks.parser.for("javascript/auto").tap("Test", (parser) => {
					parser.hooks.expression
						.for("BLOCK")
						.tap({ name: "Test", path: true }, (path, node) => {
							parser.state.module.addPresentationalDependency(
								new ConstDependency(
									"{ let a = 2; seen.push(a); }",
									path.range(node)
								)
							);
							return true;
						});
				});
			});
		},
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
					// a build that restores the code from the cache parses nothing
					const generated = [...compilation.modules].some(
						(module) =>
							module.constructor.name === "ConcatenatedModule" &&
							compilation.codeGeneratedModules.has(module)
					);
					if (generated && parses !== 1) {
						compilation.errors.push(
							new Error(`${parses} inner modules were parsed again, not 1`)
						);
					}
				});
			});
		}
	]
};
