"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const configurations = [];

for (const concatenateModules of [false, true]) {
	for (const minimize of [false, true]) {
		configurations.push({
			mode: "production",
			optimization: { concatenateModules, minimize }
		});
	}
}

module.exports = configurations;
