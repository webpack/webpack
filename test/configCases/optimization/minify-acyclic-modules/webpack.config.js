"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(concatenateModules: boolean, entry?: string) => Configuration} */
const config = (concatenateModules, entry = "./index.js") => ({
	mode: "production",
	entry,
	optimization: { concatenateModules, minimize: true, minimizer: ["..."] }
});

module.exports = [
	config(true),
	config(false),
	config(true, "./cache-index.js")
];
