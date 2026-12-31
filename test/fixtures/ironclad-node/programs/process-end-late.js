"use strict";

/* eslint-disable no-console */

// A timer that is due before the end has been told still has the program go on.
let count = 0;

process.on("exit", (code) => console.log("exit", code));
process.on("beforeExit", () => {
	console.log("before");
	if (count++ > 1) return;
	setTimeout(() => console.log("more"), 1);
	const start = Date.now();
	while (Date.now() - start < 20);
});
