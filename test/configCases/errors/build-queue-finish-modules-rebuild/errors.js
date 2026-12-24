"use strict";

// `late.js` fails twice: on the first build and when the rebuild imports it again
module.exports = [
	[{ moduleName: /late\.js$/ }, /the beforeStart tap failed/],
	[{ moduleName: /late\.js$/ }, /the beforeStart tap failed/],
	[{ moduleName: /later\.js$/ }, /the beforeStart tap failed/]
];
