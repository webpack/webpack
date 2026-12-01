"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: {
		// reaches the shared `import()` first and creates its chunk
		"async-chunks": "./index.js",
		"no-async-chunks": {
			import: "./index.js",
			asyncChunks: false
		}
	},
	output: {
		filename: "[name].js"
	},
	target: "web",
	externals: {
		fs: "commonjs fs"
	},
	node: {
		__filename: false
	}
};
