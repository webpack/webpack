"use strict";

module.exports = [
	[/^embedded source maps: 'devtool: "inline-source-map"'/],
	[
		/^webpack alias recommendations/,
		/applied to a request: 'unused-aliased'\./
	],
	[
		/^webpack define recommendations/,
		/never referenced by any module: UNUSED_FLAG\./
	],
	[
		/^webpack externals recommendations/,
		/declared but never imported: unused-external\./
	],
	[/^unused federation config: 1 entry/, /\n {2}unused-remote \(remote\)/],
	[/^webpack rule recommendations/, /module\.rules\[0\]\.test .* only matches/],
	[
		/^webpack rule recommendations/,
		/never applied to a module: module\.rules\[1\]\.oneOf\[0\], module\.rules\[2\]\.oneOf\[1\], module\.rules\[3\] \(test/
	]
];
