"use strict";

// A template failing with a value other than an error still fails the module build.
module.exports = [
	[/\(Emitted value instead of an instance of Error\) null/],
	[/\(Emitted value instead of an instance of Error\) undefined/],
	[/\(Emitted value instead of an instance of Error\) Symbol\(reason\)/],
	[/\(Emitted value instead of an instance of Error\) \[object Object\]/]
];
