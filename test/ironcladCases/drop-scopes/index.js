"use strict";

// Every binding is dropped at the end of its scope, as in Rust; a closure that
// captures one owns it. Any throw here is a bug in the instrumentation.

/**
 * @param {number} first a parameter, dropped when the function ends
 * @param {{ second: number }} options a destructured one
 * @returns {number} what every scope added up
 */
const scopes = (first, { second }) => {
	/** @mut */
	var total = first + second;
	{
		let inner = total;
		const { half } = { half: inner / 2 };
		total += half;
	}
	try {
		throw new Error("caught");
	} catch (err) {
		const message = /** @type {Error} */ (err).message;
		total += message.length;
	}
	for (const item of [1, 2]) total += item;
	outer: for (const [value] of [[1], [2], [3]]) {
		const doubled = value * 2;
		if (doubled === 2) continue;
		for (const nested of [value]) {
			if (nested === 3) break outer;
		}
		total += doubled;
	}
	for (const key in { a: 1 }) total += key.length;
	for (let i = 0; i < 2; i++) total += i;
	try {
		const early = total;
		return early;
	} finally {
		total = 0;
	}
};

/**
 * @param {number} start where to count from
 * @returns {Generator<number>} two values, the drop waiting for the end
 */
function* counter(start) {
	const step = 1;
	yield start;
	yield start + step;
}

/**
 * @param {number} value what to hand back after a pause
 * @returns {Promise<number>} the value
 */
const later = async (value) => {
	const kept = value;
	await null;
	return kept;
};

/**
 * @param {number} value what the closure keeps
 * @returns {() => number} a closure that owns `value`, as a Rust `move` one
 */
const capture = (value) => {
	const own = value + 1;
	return () => own;
};

module.exports.run = async () => {
	const results = [
		scopes(1, { second: 2 }),
		[...counter(4)].join(),
		await later(5),
		capture(6)()
	];
	if (results.join(" ") !== "19.5 4,5 5 7") {
		throw new Error(`unexpected ${results.join(" ")}`);
	}
};
