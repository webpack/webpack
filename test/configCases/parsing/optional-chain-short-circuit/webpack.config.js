"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	optimization: {
		minimize: false
	},
	plugins: [new DefinePlugin({ NULL_VALUE: "null" })]
};
