"use strict";

const { pathToFileURL } = require("url");

/**
 * Invokes the fixture's exports after importing its original or printed module.
 * @returns {Promise<void>} when both branch choices have run
 */
async function main() {
	const [, , file] = process.argv;
	/** @type {string[]} */
	const events = [];
	const root = Object.assign(global, {
		p: true,
		s: 9,
		q() {
			events.push("q");
		},
		r() {
			events.push("r");
			return 11;
		},
		x() {
			events.push("x");
		},
		f() {
			return 1;
		},
		/** @param {number} value what the fixture passes */
		g(value) {
			events.push(`g${value}`);
		}
	});
	const exports =
		/** @type {{ a: () => void, b: () => void, c: () => number, d: () => void }} */ (
			await import(pathToFileURL(file).href)
		);
	const values = [exports.a(), exports.b(), exports.c(), exports.d()].map(
		String
	);
	root.p = false;
	values.push(
		...[exports.a(), exports.b(), exports.c(), exports.d()].map(String)
	);
	process.stdout.write(
		`${JSON.stringify({ values, trace: events.join("|") })}\n`
	);
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
