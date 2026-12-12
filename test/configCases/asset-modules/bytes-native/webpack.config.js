"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const configurations = [
	{ name: "native-web", target: "browserslist: chrome 140" },
	{ name: "native-node", target: "node25" },
	{
		name: "native-neutral",
		target: ["browserslist: chrome 140", "node25"],
		output: { chunkFormat: "array-push", chunkLoading: false }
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
		output: { chunkFormat: "array-push", chunkLoading: false }
	},
	{
		name: "native-webworker",
		target: "webworker",
		output: { environment: { uint8ArrayFromBase64: true } }
	},
	{ name: "native-deno", target: "deno2.5" },
	{ name: "native-bun", target: "bun1.2" },
	{ name: "native-electron-main", target: "electron38-main" },
	{ name: "native-electron-renderer", target: "electron38-renderer" },
	{ name: "native-electron-preload", target: "electron38-preload" },
	{
		name: "native-esm",
		target: "browserslist: chrome 140",
		output: { module: true }
	}
];

module.exports = configurations.map((configuration) => ({
	mode: "none",
	...configuration
}));
