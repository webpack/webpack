"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const configurations = [
	{ name: "native-web", target: "browserslist: chrome 140" },
	{ name: "native-node", target: "node25" },
	{
		name: "native-neutral",
		target: ["browserslist: chrome 140", "node25"],
		output: { module: true }
	},
	{
		name: "native-explicit",
		target: "web",
		output: {
			environment: { uint8ArrayFromBase64: true, arrowFunction: false }
		}
	},
	{
		name: "legacy-override",
		target: "browserslist: chrome 140",
		output: { environment: { uint8ArrayFromBase64: false } }
	},
	{ name: "legacy-web", target: "web" },
	{
		name: "legacy-neutral",
		target: ["web", "node25"],
		output: { module: true }
	}
];

module.exports = configurations.map((configuration) => ({
	mode: "none",
	...configuration
}));
