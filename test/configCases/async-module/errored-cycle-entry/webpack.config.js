"use strict";

const path = require("path");
const { ProvidePlugin } = require("../../../../");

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
		"dynamic-import": "./dynamic-import.js",
		provided: "./provided.js"
	},
	output: {
		filename: `${name}/[name].js`,
		strictModuleErrorHandling
	},
	plugins: [
		new ProvidePlugin({
			PROVIDED: [path.resolve(__dirname, "provided-peer.js"), "value"]
		})
	]
});

/** @type {Configuration[]} */
module.exports = [
	config("default", false),
	config("strict", true),
	{
		...config("no-cycle", false),
		entry: { main: "./no-cycle-test.js", "no-cycle": "./no-cycle.js" }
	}
];
