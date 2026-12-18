"use strict";

module.exports = ["cjs", "mjs"].map((extension) => ({
	target: "node",
	output: {
		filename: `bundle.${extension}`,
		chunkFilename: `[id].${extension}`,
		module: extension === "mjs",
		environment: {
			nodePrefixForCoreModules: false
		}
	}
}));
