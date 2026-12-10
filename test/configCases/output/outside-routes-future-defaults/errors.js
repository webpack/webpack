"use strict";

const expected = [
	[
		/Asset "\.\.\/routes-out\/img\.png" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/bundle0\.css" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/named-entry\.m?js" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/entry\.js" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/page\.html" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/lazy\.js" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/css-[^"]+\.css" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/worker-[^"]+\.js" is not emitted because it would be written outside of output\.path/
	],
	[
		/Copying '.*copied\.txt' to '\.\.\/routes-out\/copied\.txt' would write outside 'output\.path'/
	],
	[
		/Asset "\.\.\/routes-out\/bundle0\.m?js\.map" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/(?:\.\.\/routes-out\/)?bundle0\.css\.map" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/(?:\.\.\/routes-out\/)?named-entry\.m?js\.map" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/(?:\.\.\/routes-out\/)?entry\.js\.map" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/(?:\.\.\/routes-out\/)?lazy\.js\.map" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/(?:\.\.\/routes-out\/)?css-[^"]+\.css\.map" is not emitted because it would be written outside of output\.path/
	],
	[
		/Asset "\.\.\/routes-out\/(?:\.\.\/routes-out\/)?worker-[^"]+\.js\.map" is not emitted because it would be written outside of output\.path/
	]
];

// A minimizer moves the pathinfo comments into a license file beside each
// script or style sheet and emits no source map for a script it empties.
module.exports = process.env.WEBPACK_TEST_MINIMIZE
	? [
			// the entries export a value nothing reads, so their scripts end up empty
			...expected.filter(
				([pattern]) =>
					!/(?:named-entry\\\.m\?js|\/\)\?entry\\\.js)\\\.map/.test(
						String(pattern)
					)
			),
			...[
				"bundle0\\.css",
				'css-[^"]+\\.css',
				"entry\\.js",
				"lazy\\.js",
				"named-entry\\.m?js",
				'worker-[^"]+\\.js'
			].map((name) => [
				new RegExp(
					`Asset "\\.\\.\\/routes-out\\/${name}\\.LICENSE\\.txt" is not emitted because it would be written outside of output\\.path`
				)
			])
		]
	: expected;
