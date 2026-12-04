"use strict";

const REFUSED =
	/^\S+ from minimizer-webpack-plugin\njavascript syntax: the one-pass minify reads one source text and prints code: `parse\.spidermonkey`, `format\.ast`, `format\.spidermonkey` and `format\.code: false` are not supported\n/;

module.exports = [
	{ file: /^parse-spidermonkey\.js$/, message: REFUSED },
	{ file: /^format-ast\.js$/, message: REFUSED },
	{ file: /^format-spidermonkey\.js$/, message: REFUSED },
	{ file: /^format-no-code\.js$/, message: REFUSED },
	// A parse error keeps its own message and line, as terser reports one.
	{
		file: /^broken\.js$/,
		message:
			/^broken\.js from minimizer-webpack-plugin\nUnexpected token \[broken\.js:1,/
	}
];
