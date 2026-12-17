"use strict";

// Every binding is dropped at the end of its scope, as in Rust; a closure that
// captures one owns it. Any throw here is a bug in the instrumentation.

/**
 * @param {number} first a parameter, dropped when the function ends
 * @param {{ second: number }} options a destructured one
 * @returns {number} what every scope added up
 */
const scopes = (first, { second }) => {
	/** @type {Mutable<number>} */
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
 * @param {Mutable<{ items: number[] }>} holder what to count
 * @returns {number} how many items it holds
 */
const countItems = (holder) => {
	/** @type {Borrowed<number[]>} */
	const items = holder.items;
	const count = items.length;
	holder.items = [];
	return count;
};

/**
 * @returns {string} what reading a binding before its declaration threw
 */
const deadZone = () => {
	try {
		// eslint-disable-next-line no-use-before-define
		return String(late);
	} catch (err) {
		return /** @type {Error} */ (err).name;
	}
	// eslint-disable-next-line no-unreachable
	const late = 1;
};

/**
 * @param {number} kind which case to enter
 * @returns {string} what the other case's declaration left behind
 */
const switchDeadZone = (kind) => {
	try {
		switch (kind) {
			case 1:
				// eslint-disable-next-line no-case-declarations
				const declared = 1;
				return String(declared);
			default:
				// eslint-disable-next-line no-use-before-define
				return String(declared);
		}
	} catch (err) {
		return /** @type {Error} */ (err).name;
	}
};

/**
 * @param {number[]} list numbers
 * @param {number} offset what to add, captured by built-in callbacks only
 * @returns {number[]} the shifted numbers above the offset
 */
const shifted = (list, offset) => {
	const extra = offset * 2;
	return list.map((item) => item + extra).filter((item) => item > offset);
};

/**
 * @param {number} offset what a kept callback captures
 * @returns {number} what that callback returns once its scope has ended
 */
const keptByCustomMap = (offset) => {
	/**
	 * @type {Mutable<(() => number)[]>}
	 */
	const kept = [];
	const custom = {
		/**
		 * @param {() => number} callback kept to be called later, as no built-in `map` would
		 * @returns {void}
		 */
		map(callback) {
			kept.push(callback);
		}
	};
	const outer = () => {
		const captured = offset + 1;
		custom.map(/** @type {MoveClosure<() => number>} */ (() => captured));
	};
	outer();
	return kept[0]();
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
	return /** @type {MoveClosure<() => number>} */ (() => own);
};

/**
 * @param {Mutable<Set<number>>} seen what was visited, copied before it first grows
 * @returns {number} how many were visited: `seen` is set again inside the loop,
 * yet lives across its iterations, as `ExportInfo._getTarget`'s does
 */
const visit = (seen) => {
	/** @type {Mutable<boolean>} */
	let owned = false;
	for (let step = 0; ; step++) {
		if (seen.has(step)) return seen.size;
		if (!owned) {
			seen = new Set(seen);
			owned = true;
		}
		seen.add(step + 1);
	}
};

module.exports.run = async () => {
	const results = [
		scopes(1, { second: 2 }),
		[...counter(4)].join(),
		await later(5),
		capture(6)(),
		double(7),
		countItems({ items: [1, 2] }),
		/** @type {{ base?: number }} */ (/** @type {unknown} */ (Settings)).base,
		deadZone(),
		switchDeadZone(1),
		switchDeadZone(2),
		shifted([1, 2], 1).join(),
		keptByCustomMap(8),
		visit(new Set())
	];
	if (results.join(" ") !== "33.5 4,5 5 7 14 2 3 ReferenceError 1 ReferenceError 3,4 9 1") {
		throw new Error(`unexpected ${results.join(" ")}`);
	}
};
