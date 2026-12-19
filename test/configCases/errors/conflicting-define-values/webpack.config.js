"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new DefinePlugin({ VALUE: JSON.stringify("a") }),
		new DefinePlugin({ VALUE: JSON.stringify("b") })
	]
};
