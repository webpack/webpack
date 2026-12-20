"use strict";

const path = require("path");

/** @import { Configuration, ConfigurationEnv } from "../../../../" */

/** @type {(env: ConfigurationEnv | undefined, options: { testPath: string }) => Configuration} */
module.exports = (env, { testPath }) => ({
	output: {
		allowOutside: [path.join(testPath, "..", "allow-outside-copy-allowed")],
		copy: [{ from: path.resolve(__dirname, "copied.txt"), to: "../denied" }]
	}
});
