"use strict";

module.exports = [
	[/^embedded source maps: 'devtool: "inline-source-map"'/],
	[
		/^webpack define recommendations/,
		/never referenced by any module: UNUSED_FLAG\./
	],
	[/^webpack rule recommendations/, /module\.rules\[0\]\.test .* only matches/]
];
