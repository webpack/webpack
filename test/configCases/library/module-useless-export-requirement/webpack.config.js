"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
const common = {
	mode: "production",
	output: {
		module: true,
		filename: "[name].mjs",
		library: {
			type: "module"
		},
		chunkFormat: "module"
	}
};

const configs = [
	{
		name: "entry1",
		entry: "./entry1.js"
	},
	{
		name: "entry2",
		entry: "./entry2.js"
	},
	{
		name: "entry3",
		entry: "./entry3.js",
		optimization: {
			avoidEntryIife: false
		}
	},
	{
		name: "entry4",
		entry: "./entry4.js",
		css: true
	},
	{
		name: "entry5",
		entry: "./entry5.js"
	}
];

module.exports = configs.reduce(
	/** @type {(result: Configuration[], config: (typeof configs)[number]) => Configuration[]} */ (
		result,
		{ name, entry, optimization, css }
	) => {
		const extra = css
			? { experiments: { ...common.experiments, css: true } }
			: {};
		result.push({
			...common,
			...extra,
			optimization: {
				...optimization,
				concatenateModules: true
			},
			entry: {
				[`${name}-concat`]: entry
			}
		});
		result.push({
			...common,
			...extra,
			optimization: {
				...optimization,
				concatenateModules: false
			},
			entry: {
				[`${name}-no-concat`]: entry
			}
		});
		return result;
	},
	[]
);
