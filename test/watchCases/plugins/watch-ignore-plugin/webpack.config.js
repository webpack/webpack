"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.WatchIgnorePlugin({
			// a regexp with the `g` or `y` flag keeps its last index between tests
			paths: [
				/file\.js$/,
				/foo$/,
				"glob-ignored.js",
				/.*global-.\.js$/g,
				/.*sticky-.\.js$/y
			]
		})
	]
};
