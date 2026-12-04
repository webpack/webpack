"use strict";

const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {(env: Env, options: TestOptions) => Configuration} */
module.exports = (env, { testPath }) => ({
	mode: "development",
	experiments: {
		buildHttp: {
			allowedUris: ["http://localhost:9990/"],
			lockfileLocation: path.join(testPath, "webpack.lock"),
			cacheLocation: false,
			upgrade: false,
			frozen: false
		}
	}
});
