"use strict";

const { describeCases } = require("./templates/ConfigTestCases");

describeCases({
	name: "ConfigCacheTestCases",
	cache: {
		type: "filesystem",
		// An idle store between a case's two runs would make the second run's
		// writes invalidate the pack again; store only when the compiler closes.
		idleTimeout: 3600000,
		idleTimeoutForInitialStore: 3600000,
		idleTimeoutAfterLargeChanges: 3600000,
		buildDependencies: {
			defaultWebpack: []
		}
	}
});
