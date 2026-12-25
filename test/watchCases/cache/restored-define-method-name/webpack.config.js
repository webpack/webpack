"use strict";

const { DefinePlugin } = require("../../../../");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	cache: { type: "filesystem" },
	optimization: { minimize: false },
	plugins: [
		(compiler) => {
			// Both steps' methods have the same source.
			const name = `step${currentWatchStep.step}`;
			const methods = {
				/**
				 * @returns {number} a value
				 */
				[name]() {
					return 1;
				}
			};
			new DefinePlugin({
				METHOD: methods[name],
				NESTED: { method: methods[name] }
			}).apply(compiler);
		}
	]
};
