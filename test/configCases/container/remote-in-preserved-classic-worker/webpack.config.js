"use strict";

const { ModuleFederationPlugin } = require("../../../../").container;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		name: "remote",
		target: "webworker",
		entry: {},
		output: {
			filename: "remote-[name].js",
			chunkFilename: "remote-[id].js",
			publicPath: "https://test.cases/path/",
			uniqueName: "remote"
		},
		plugins: [
			new ModuleFederationPlugin({
				name: "remote",
				filename: "remote-container.js",
				library: { type: "self", name: "remote" },
				exposes: ["./module"]
			})
		]
	},
	{
		name: "host",
		target: "web",
		output: {
			module: true,
			filename: "[name].mjs",
			workerChunkFilename: "[name].js",
			uniqueName: "host"
		},
		module: {
			parser: {
				javascript: {
					classicWorker: "preserve"
				}
			}
		},
		externals: {
			remote: "script remote@https://test.cases/path/remote-container.js"
		}
	}
];
