"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {(env: Env, options: TestOptions) => Configuration[]} */
module.exports = (env, { testPath }) =>
	[{}, { maxLength: 3 }].map((options, i) => ({
		recordsInputPath: path.resolve(__dirname, "records.json"),
		recordsOutputPath: path.resolve(testPath, `records-${i}.json`),
		optimization: { moduleIds: false },
		plugins: [new webpack.ids.DeterministicModuleIdsPlugin(options)]
	}));
