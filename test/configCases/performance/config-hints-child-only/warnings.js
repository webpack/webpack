"use strict";

module.exports = [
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
	[
		/^webpack rule recommendations/,
		/never applied to a module: module\.rules\[0\] \(test: \/\\\.unused\$\/\)\./
	]
];
