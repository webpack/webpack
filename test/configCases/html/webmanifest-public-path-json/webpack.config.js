"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	node: { __dirname: false },
	output: { publicPath: "https://cdn.example/a\\b&c'\"<d>/" },
	experiments: { html: true }
};
