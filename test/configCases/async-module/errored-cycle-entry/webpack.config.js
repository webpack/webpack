"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(name: string, strictModuleErrorHandling: boolean) => Configuration} */
const config = (name, strictModuleErrorHandling) => ({
	name,
	target: "node",
	node: { __dirname: false },
	entry: {
		main: "./index.js",
		entry: "./entry.js",
		"self-import": "./self-import.js",
		member: "./member.js",
		outside: "./outside.js",
		"dynamic-import": "./dynamic-import.js"
	},
	output: {
		filename: `${name}/[name].js`,
		strictModuleErrorHandling
	}
});

/** @type {Configuration[]} */
module.exports = [config("default", false), config("strict", true)];
