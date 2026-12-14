"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	optimization: { nodeEnv: false },
	plugins: [
		new DefinePlugin({
			// the shape issue 24086 was reported against (Vue CLI)
			"process.env": { NODE_ENV: JSON.stringify("test") },
			OBJECT: { SUB: { a: 1 } },
			"OBJECT.DOTTED": { b: 2 },
			"import.meta.custom": { a: 1 }
		})
	]
};
