"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration, ConfigurationEnv } from "../../../../" */

// a newline in the query is part of the request, as a key separator would be
const request = "./other.js?x";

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
		const order = fs
			.readFileSync(path.join(srcPath, "order.txt"), "utf8")
			.trim();
		return {
			main: [
				...(order === "first"
					? [request, request, `${request}\n`]
					: [request, `${request}\n`]),
				"./index.js"
			]
		};
	}
});
