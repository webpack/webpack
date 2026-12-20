"use strict";

const { reportedFor } = require("../../../../helpers/minimizerCases");

const REFUSED =
	/javascript syntax: the one-pass minify reads one source text and prints code: `parse\.spidermonkey`, `format\.ast`, `format\.spidermonkey` and `format\.code: false` are not supported/;

module.exports = [
	[reportedFor("parse-spidermonkey.js"), REFUSED],
	[reportedFor("format-ast.js"), REFUSED],
	[reportedFor("format-spidermonkey.js"), REFUSED],
	[reportedFor("format-no-code.js"), REFUSED],
	// A parse error keeps its own message and line, as terser reports one.
	[reportedFor("broken.js"), /Unexpected token \[broken\.js:1,/]
];
