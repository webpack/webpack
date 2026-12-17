"use strict";

// A template failing with no error value still fails the module build.
module.exports = [
	[/\(Emitted value instead of an instance of Error\) null/],
	[/\(Emitted value instead of an instance of Error\) undefined/]
];
