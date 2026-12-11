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
	}
});
