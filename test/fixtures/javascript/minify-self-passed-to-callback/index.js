"use strict";
function capture(fn) {
	return fn;
}
function once() {
	function run() {
		return capture(run);
	}
	const saved = run();
	return saved() === saved;
}
function repeated() {
	function run() {
		return capture(run);
	}
	const values = [];
	for (let i = 0; i < 2; i++) values.push(run());
	return values[0] === values[1];
}
console.log(once(), repeated());
