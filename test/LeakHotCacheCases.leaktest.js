"use strict";

require("./helpers/warmup-webpack");

const { describeCases } = require("./templates/LeakHotCases");

// the hot cases again on the filesystem cache, whose pack and idle store the
// memory cache never runs
describeCases({
	name: "LeakHotCacheCases",
	cache: {
		type: "filesystem",
		buildDependencies: {
			defaultWebpack: []
		}
	}
});
