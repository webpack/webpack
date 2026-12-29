"use strict";

/** @import { Configuration } from "../../../../" */

const dependOn = {
	base: "./shared.js",
	main: { import: ["./shared.js", "./index.js"], dependOn: "base" }
};
const siblings = { base: "./shared.js", main: ["./shared.js", "./index.js"] };

/** @type {Configuration[]} */
const configurations = [
	{ name: "depend-on", entry: dependOn },
	{
		name: "depend-on-ancestor",
		entry: {
			base: "./shared.js",
			middle: { import: "./state.js", dependOn: "base" },
			main: { import: ["./shared.js", "./index.js"], dependOn: "middle" }
		}
	},
	{
		name: "depend-on-module",
		entry: dependOn,
		output: { module: true },
		optimization: { runtimeChunk: "single" }
	},
	{
		name: "siblings-module",
		entry: siblings,
		output: { module: true },
		optimization: { runtimeChunk: "single" }
	},
	{
		name: "split-module",
		entry: siblings,
		output: { module: true },
		optimization: {
			runtimeChunk: true,
			splitChunks: { chunks: "all", minSize: 0 }
		}
	},
	{
		name: "library",
		entry: {
			base: { import: "./shared.js", library: { type: "module" } },
			main: { import: ["./shared.js", "./library.js"], dependOn: "base" }
		},
		output: { module: true }
	},
	{
		name: "library-single",
		entry: {
			base: { import: "./shared.js", library: { type: "module" } },
			main: ["./shared.js", "./library.js"]
		},
		output: { module: true },
		optimization: { runtimeChunk: "single" }
	}
];

/**
 * @param {"development" | "production"} mode the mode to build every configuration in
 * @returns {Configuration[]} the configurations
 */
const inMode = (mode) =>
	configurations.map((configuration) => {
		const filename = `${configuration.name}-${mode}/[name].${
			configuration.output ? "mjs" : "js"
		}`;

		return {
			...configuration,
			name: `${configuration.name}-${mode}`,
			mode,
			devtool: false,
			target: configuration.output ? "node14" : "web",
			output: {
				...configuration.output,
				filename,
				chunkFilename: filename
			},
			externals: { library: "module ./base.mjs" }
		};
	});

module.exports = [...inMode("development"), ...inMode("production")];
