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
			const expanded = currentWatchStep.step === "1";
			const trailing = [1];
			/** @type {number[]} */
			const holes = [];
			const nested = [2];
			if (expanded) {
				trailing.length = 2;
				holes.length = 3;
				nested.length = 2;
			}
			new DefinePlugin({
				TRAILING: trailing,
				HOLES: holes,
				NESTED: { array: [nested] },
				SHAPE: expanded ? [1] : { 0: 1 }
			}).apply(compiler);
		}
	]
};
