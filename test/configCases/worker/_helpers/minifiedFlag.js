"use strict";

const webpack = require("../../../../");

/**
 * Defines `__MINIFIED__` for a case's bundle, which a web target can't read `process` from.
 * @returns {import("../../../../").WebpackPluginInstance} the define plugin
 */
module.exports = () =>
	new webpack.DefinePlugin({
		__MINIFIED__: JSON.stringify(Boolean(process.env.WEBPACK_TEST_MINIMIZE))
	});
