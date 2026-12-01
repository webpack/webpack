"use strict";

const { IgnorePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	plugins: [new IgnorePlugin({ resourceRegExp: /missing/ })]
};
