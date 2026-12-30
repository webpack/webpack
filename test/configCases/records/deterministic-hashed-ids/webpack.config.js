"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {"default" | "length" | "strict"} kind how the variant gives ids
 * @returns {(env: Env, options: TestOptions) => Configuration} the variant
 */
const variant =
	(kind) =>
	(env, { testPath }) => ({
		recordsInputPath: path.resolve(__dirname, "records.json"),
		recordsOutputPath: path.resolve(testPath, `records-${kind}.json`),
		optimization: { moduleIds: kind === "default" ? "deterministic" : false },
		plugins: [
			new webpack.DefinePlugin({ __TEST_KIND__: JSON.stringify(kind) }),
			...(kind === "default"
				? []
				: [
						new webpack.ids.DeterministicModuleIdsPlugin(
							kind === "length" ? { maxLength: 3 } : { failOnConflict: true }
						)
					])
		]
	});

module.exports = [variant("default"), variant("length"), variant("strict")];
