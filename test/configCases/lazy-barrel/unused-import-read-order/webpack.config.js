"use strict";

const checkBuildOrder = require("../_helpers/checkBuildOrder");

module.exports = [false, true].map((concatenateModules) =>
	checkBuildOrder({
		mode: "production",
		entry: "./index.js",
		optimization: { minimize: false, concatenateModules }
	})
);
