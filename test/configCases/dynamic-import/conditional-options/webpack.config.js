"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = [];

for (const target of ["node", "web"]) {
	for (const dynamicImportMode of /** @type {const} */ ([
		"lazy",
		"eager",
		"weak",
		"lazy-once"
	])) {
		module.exports.push({
			target,
			optimization: { inlineExports: true },
			module: {
				parser: { javascript: { dynamicImportMode } },
				rules: [
					{
						with: { type: "json" },
						type: "json",
						loader: require.resolve("./attribute-loader.js")
					}
				]
			}
		});
	}
}
