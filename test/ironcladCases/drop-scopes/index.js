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
	rows: for (let row = 0; row < 3; row++) {
		for (let column = 0; column < 3; column++) {
			if (column > row) continue rows;
			total += column;
		}
	}
	switch (second) {
		case 1: {
			break;
		}
		default:
			const fallback = first * 10;
			total += fallback;
	}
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
 * @param {number} value what to double
 * @returns {number} twice the value, `value` dropped once it is read
 */
const double = (value) => value * 2;

/**
 * The borrow of `holder.items` ends at its last use, so `holder` may then change.
 * @mut holder
 * @param {{ items: number[] }} holder what to count
 * @returns {number} how many items it holds
 */
const countItems = (holder) => {
	/** @b */
	const items = holder.items;
	const count = items.length;
	holder.items = [];
	return count;
};

class Settings {
	static {
		const base = 3;
		Settings.base = base;
	}
}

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
		capture(6)(),
		double(7),
		countItems({ items: [1, 2] }),
		/** @type {{ base?: number }} */ (/** @type {unknown} */ (Settings)).base
	];
	if (results.join(" ") !== "33.5 4,5 5 7 14 2 3") {
		throw new Error(`unexpected ${results.join(" ")}`);
	}
};
