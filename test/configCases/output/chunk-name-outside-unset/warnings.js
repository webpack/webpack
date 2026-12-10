"use strict";

module.exports = [
	[
		/Asset "\.\.\/chunk-name-outside-unset-sibling\/lazy\.js" is written outside of output\.path .*experiments\.futureDefaults/
	],
	// a minimizer moves the pathinfo comments into a license file beside the chunk
	...(process.env.WEBPACK_TEST_MINIMIZE
		? [
				[
					/Asset "\.\.\/chunk-name-outside-unset-sibling\/lazy\.js\.LICENSE\.txt" is written outside of output\.path/
				]
			]
		: [])
];
