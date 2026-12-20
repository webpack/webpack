"use strict";

/** @import { Configuration, ParserOptionsByModuleTypeKnown, RuleSetRule } from "../../../../" */

// ESM output bakes the asset's hashed filename into the consumer: as a literal for
// `new URL()`, and as the wrapper's url where a rule's public path needs the base.
/** @type {Configuration[]} */
module.exports =
	/** @satisfies {{ name: string, parser: ParserOptionsByModuleTypeKnown["javascript"], generator: RuleSetRule["generator"] }[]} */ ([
		{ name: "analyzable", parser: {}, generator: {} },
		{
			name: "rule-public-path",
			parser: { url: "relative" },
			generator: { publicPath: "images/" }
		}
	]).map(({ name, parser, generator }, index) => ({
		name,
		mode: "development",
		target: "node",
		devtool: false,
		cache: { type: "memory" },
		entry: {
			bundle: { import: "./index.js", filename: `bundle${index}.mjs` }
		},
		output: {
			module: true,
			// both compilers share the output directory
			clean: false,
			assetModuleFilename: `[name]-${index}.[contenthash:8][ext]`
		},
		module: {
			parser: { javascript: parser },
			rules: [{ test: /\.txt$/, type: "asset/resource", generator }]
		}
	}));
