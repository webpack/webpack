"use strict";

const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [
			{
				test: /\.txt$/,
				type: "javascript/auto",
				use: path.resolve(__dirname, "loader.js")
			}
		]
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				compilation.hooks.afterSeal.tap("Test", () => {
					const { moduleGraph } = compilation;
					for (const module of compilation.modules) {
						/** @type {Set<import("../../../../").Module>} */
						const seen = new Set();
						for (
							let issuer = moduleGraph.getIssuer(module);
							issuer;
							issuer = moduleGraph.getIssuer(issuer)
						) {
							// stats follow the issuers until there is none
							if (seen.has(issuer)) {
								throw new Error(`${issuer.identifier()} issues itself`);
							}
							seen.add(issuer);
						}
					}
				});
			});
		}
	]
};
