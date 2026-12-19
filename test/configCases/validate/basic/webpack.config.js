"use strict";

/** @import { Configuration } from "../../../../types.d.ts" */

/** @type {Configuration & { unknown: boolean }} */
module.exports = {
	validate: false,
	unknown: true,
	mode: "production",
	entry: "./test.js"
};
