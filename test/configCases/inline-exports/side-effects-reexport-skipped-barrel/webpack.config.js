"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		mode: "production",
		optimization: { minimize: false, concatenateModules: false }
	},
	{
		mode: "production",
		optimization: { minimize: false, concatenateModules: true }
	}
];
