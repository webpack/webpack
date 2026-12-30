"use strict";

/* eslint-disable no-console */

// Run by itself, with an input: reads it line by line, then as a whole.
const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const readline = require("readline");

if (process.argv[2] === undefined) {
	const run = (argument, input) => {
		const [file, ...args] =
			process.argv[0] === process.argv[1]
				? [process.argv[0]]
				: [process.argv[0], process.argv[1]];
		const { status, stdout, stderr } = childProcess.spawnSync(
			file,
			[...args, argument],
			{ input, encoding: "utf8" }
		);
		console.log(argument, status, JSON.stringify(stdout), stderr.length > 0);
	};
	run("lines", "one\ntwo\r\nthree");
	run("whole", "é✓".repeat(30000));
	run("whole", undefined);
	run("unread", "never read");
	run("throws", "");
	run("rejects", "");
	run("exits", "");
	run("paused", "x");
	run("watches", "");
} else if (process.argv[2] === "lines") {
	const lines = [];
	readline
		.createInterface({ input: process.stdin })
		.on("line", (line) => lines.push(line))
		.on("close", () => console.log(lines.join("|")));
} else if (process.argv[2] === "whole") {
	let length = 0;
	process.stdin.setEncoding("utf8");
	process.stdin.on("data", (text) => {
		length += text.length;
	});
	process.stdin.on("end", () => console.log(length));
} else if (process.argv[2] === "unread") {
	process.stdin.on("end", () => console.log("end"));
	console.log("done");
} else if (process.argv[2] === "throws") {
	process.on("exit", (code) => console.log("exit", code));
	setTimeout(() => console.log("never"), 20);
	setTimeout(() => {
		throw new TypeError("thrown");
	}, 1);
} else if (process.argv[2] === "rejects") {
	process.on("exit", (code) => console.log("exit", code));
	Promise.reject(new Error("rejected"));
} else if (process.argv[2] === "exits") {
	process.on("exit", (code) => console.log("exit", code));
	console.log("before");
	process.exit(5);
} else if (process.argv[2] === "watches") {
	fs.watch(os.tmpdir(), { persistent: false }, () => {});
	console.log("does not wait");
} else {
	process.stdin.once("data", (text) => {
		process.stdin.pause();
		console.log(String(text));
	});
}
