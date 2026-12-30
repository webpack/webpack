"use strict";

/* eslint-disable no-console */

// A program of its own: what the end of one tells, and its code.
let count = 0;

process.on("exit", (code) => console.log("exit", code));
process.on("beforeExit", () => {
	console.log("before");
	if (count++ < 1) setTimeout(() => console.log("more"), 5);
});
setTimeout(() => {
	process.exitCode = 3;
}, 1);
