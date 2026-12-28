"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {{ name: string, output: Configuration["output"] }[]} */
const cases = [
	{ name: "named", output: { devtoolNamespace: "library-[name]" } },
	{ name: "fixed", output: { devtoolNamespace: "library-fixed" } },
	{
		name: "unique",
		output: { uniqueName: "app", devtoolNamespace: "[uniqueName]-[id]" }
	},
	{ name: "empty", output: { devtoolNamespace: "" } },
	{
		name: "custom",
		output: {
			devtoolNamespace: "library-[name]",
			devtoolFallbackModuleFilenameTemplate: ({ namespace, resource }) =>
				`fallback://${namespace}/${resource}`
		}
	},
	{
		name: "without-namespace",
		output: {
			devtoolNamespace: "library-[name]",
			devtoolModuleFilenameTemplate: "[resource-path]",
			devtoolFallbackModuleFilenameTemplate: "[resource]"
		}
	},
	{
		name: "stars",
		output: {
			devtoolNamespace: "library-[name]",
			devtoolModuleFilenameTemplate: "[resource-path]",
			devtoolFallbackModuleFilenameTemplate: "[resource-path]"
		}
	}
];

/** @type {Configuration[]} */
module.exports = cases.map(({ name, output }) => ({
	name,
	mode: "development",
	devtool: "source-map",
	entry: { alpha: "./index.js", beta: "./index.js", gamma: "./other.js" },
	output: { filename: `${name}-[name].js`, ...output }
}));
