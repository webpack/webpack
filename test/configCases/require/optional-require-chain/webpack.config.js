"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{ mode: "development", target: "node" },
	{ mode: "production", target: "node", optimization: { minimize: false } },
	{ mode: "production", target: "node", optimization: { minimize: true } }
];
