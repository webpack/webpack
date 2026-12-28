"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {boolean} numeric whether the variant asks for numeric ids
 * @returns {(env: Env, options: TestOptions) => Configuration} the variant
 */
const variant =
	(numeric) =>
	(env, { testPath }) => ({
		recordsInputPath: path.resolve(__dirname, "records.json"),
		recordsOutputPath: path.resolve(testPath, `records-${numeric}.json`),
		optimization: { moduleIds: numeric ? false : "deterministic" },
		plugins: [
			new webpack.DefinePlugin({ __TEST_NUMERIC__: JSON.stringify(numeric) }),
			...(numeric
				? [new webpack.ids.DeterministicModuleIdsPlugin({ maxLength: 3 })]
				: [])
		]
	});

module.exports = [variant(false), variant(true)];
