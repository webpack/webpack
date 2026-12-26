"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {(env: Env, options: TestOptions) => Configuration} */
module.exports = (env, { srcPath }) => ({
	mode: "development",
	resolve: {
		alias: {
			locales: [path.join(srcPath, "primary"), path.join(srcPath, "backup")]
		}
	}
});
