"use strict";

require("./helpers/warmup-webpack");

const { describeCases } = require("./templates/LeakWatchCases");

// the watch cases again on the filesystem cache, whose pack and idle store
// the memory cache never runs
describeCases({
	name: "LeakWatchCacheCases",
	cache: {
		type: "filesystem",
		buildDependencies: {
			defaultWebpack: []
		}
	}
});
