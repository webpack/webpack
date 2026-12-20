"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Argv } from "../../../helpers/prepareOptions.js" */
/** @import { Configuration } from "../../../../" */

/**
 * @param {Argv["env"]} env environment
 * @param {{ testPath: string }} options test paths
 * @returns {Configuration} configuration
 */
module.exports = (env, { testPath }) => ({
	plugins: [
		// closing the watching writes the trace: keep it beside the bundle
		new webpack.debug.ProfilingPlugin({
			outputPath: path.join(testPath, "events.json")
		})
	]
});
