"use strict";

require("./helpers/warmup-webpack");

const { describeCases } = require("./templates/LeakConfigCases");

// the config cases again on the filesystem cache, whose pack and serializer
// the memory cache never runs
describeCases({
	name: "LeakConfigCacheCases",
	cache: {
		type: "filesystem",
		buildDependencies: {
			defaultWebpack: []
		}
	},
	knownLeaks: [
		[
			"minimizer-webpack-plugin caches its warnings and errors with unread stacks, whose frames keep the compilation that made them",
			[
				"html/minimize-embedded-failure",
				"optimization/minimize-xml-legacy-encoding"
			]
		]
	],
	skipped: [
		[
			"the idle store holds the case's errors until the pack is written, and their unread stacks keep the compilation that made them",
			["cache-filesystem/custom-cache-item-types"]
		]
	]
});
