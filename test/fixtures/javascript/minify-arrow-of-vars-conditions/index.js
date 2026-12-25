// What a function called in place needs to print as an arrow of its `var`s: each
// name declared once, and nothing of the function's own read.
const log = [];
const note = (value) => log.push(JSON.stringify(value));
const make = (value) => ({ value });
function outer(passed) {
	note(
		(function () {
			var twice = 0;
			var twice = make(1);
			log.length;
			return twice;
		})()
	);
	note(
		(function () {
			var both = make(2),
				both = make(both);
			note(both);
			return both;
		})()
	);
	note(
		(function () {
			var own = [passed];
			own.push(arguments.length, this === undefined);
			return own;
		}).call(undefined, 1, 2)
	);
	note(
		(function () {
			"use strict";
			var strict = {};
			strict.is = this === undefined;
			return strict;
		})()
	);
	note(
		(function () {
			var named = make(3);
			note(
				(function () {
					var named = 4;
					return named;
				})()
			);
			return named;
		})()
	);
	note(
		(function () {
			var shared = make(5);
			note(typeof shared);
			return shared;
			function shared() {}
		})()
	);
	note(
		(function () {
			var first = make(6),
				second = () => first;
			note(second());
			return first;
		})()
	);
	note(
		(function () {
			var once = make(passed);
			note(once);
			return once;
		})()
	);
}
outer(1);
outer(2);
console.log(log.join());
