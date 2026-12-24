"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration, ConfigurationEnv } from "../../../../" */

/**
 * @param {ConfigurationEnv | undefined} env env
 * @param {{ srcPath: string }} argv argv
 * @returns {Configuration} configuration
 */
module.exports = (env, { srcPath }) => ({
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { concatenateModules: false },
	entry: () => {
		/** @type {Record<string, string>} */
		const entries = { main: "./index.js" };
		const flag = path.join(srcPath, "flag.txt");
		if (
			fs.existsSync(flag) &&
			fs.readFileSync(flag, "utf8").trim() === "extra"
		) {
			entries.extra = "./extra.js";
		}
		return entries;
	}
});
