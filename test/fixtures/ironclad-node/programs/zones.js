"use strict";

/* eslint-disable no-console */

// Run by itself in several time zones: what `Date` shows of each.
const childProcess = require("child_process");

const TIMES = [
	0, 1e12, 1720000000000, 1705000000000, -1e11, 500000000000, -1e12, -5e11,
	3e12, 5.01e12
];

if (process.argv[2] === undefined) {
	process.on("exit", (code) => console.log("exit", code));
	const [program, file] = process.argv;
	for (const TZ of [
		"UTC",
		"Europe/Berlin",
		"Asia/Kolkata",
		"America/New_York",
		"Asia/Kathmandu",
		"Pacific/Auckland",
		"America/Sao_Paulo",
		"Asia/Tokyo",
		"Europe/London"
	]) {
		const { stdout } = childProcess.spawnSync(
			program,
			program === file ? ["show"] : [file, "show"],
			{ env: { TZ }, encoding: "utf8" }
		);
		console.log(`${TZ}\n${stdout}`);
	}
} else {
	for (const time of TIMES) console.log(String(new Date(time)));
}
