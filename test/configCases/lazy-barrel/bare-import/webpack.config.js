"use strict";

const createLazyMakeTest = require("../_helpers/createLazyMakeTest");

module.exports = createLazyMakeTest(
	["lib/index.js", "lib/b.js", "lib/dep-a.js", "lib/dep-pure.js"],
	[
		{
			name: "development",
			mode: "development",
			devtool: false
		},
		{
			name: "production",
			mode: "production",
			optimization: {
				concatenateModules: false,
				minimize: false
			}
		}
	]
);
