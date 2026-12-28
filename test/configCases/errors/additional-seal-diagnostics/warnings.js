"use strict";

module.exports = [
	[/a reported by a seal/],
	[/b reported once/],
	[/c reported in two files/, { file: /^every-seal\.js$/ }],
	[/c reported in two files/, { file: /^first-seal\.js$/ }],
	[/z reported before the seal/]
];
