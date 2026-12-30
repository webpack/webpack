"use strict";

/* eslint-disable no-console, n/no-unsupported-features/node-builtins, prefer-promise-reject-errors */

// A program of its own: what nothing caught, and what the program has for it.
const wait = () =>
	new Promise((resolve) => {
		setTimeout(resolve, 5);
	});

process.on("uncaughtException", (error, origin) => {
	console.log("uncaught", error.message, origin);
});
process.on("exit", (code) => console.log("exit", code));

const main = async () => {
	process.nextTick(() => {
		throw new Error("tick");
	});
	await wait();
	queueMicrotask(() => {
		throw new Error("job");
	});
	await wait();
	setTimeout(() => {
		throw new Error("timer");
	}, 1);
	await wait();
	Promise.reject(new Error("rejected"));
	await wait();
	const late = Promise.reject(new Error("late"));
	Promise.resolve().then(() =>
		late.catch((error) => console.log("caught", error.message))
	);
	await wait();
	process.on("unhandledRejection", (reason, promise) => {
		console.log("unhandled", reason, promise instanceof Promise);
	});
	Promise.reject(3);
	await wait();
	process.exitCode = 4;
};

main();
