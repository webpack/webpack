"use strict";

// The minimizer parses the bundle as the module it is, so it refuses the code too
module.exports = process.env.WEBPACK_TEST_MINIMIZE
	? [[{ message: /Deleting local variable in strict mode/ }]]
	: [];
