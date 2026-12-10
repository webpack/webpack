"use strict";

// The minimizer parses the chunk this case breaks on purpose, so it reports it too
module.exports = process.env.WEBPACK_TEST_MINIMIZE
	? [[{ message: /broken\.js from minimizer-webpack-plugin/ }]]
	: [];
