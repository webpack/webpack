"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

/** @typedef {{ name: string, count: i32 }} Entry */

const {
	COUNTS,
	KINDS,
	PAIRS,
	ROWS,
	addAll,
	apply,
	group,
	joinAll,
	keep,
	note,
	splitAt
} =
	/** @type {{ COUNTS: Map<string, i32>, KINDS: { first: string, second: string }, PAIRS: { name: string, places: i32[] }[], ROWS: string[][], addAll: (values: MutablyBorrowed<i32[]>, more: Borrowed<Set<i32>>) => i32, apply: (run: (text: string) => string, text: string) => string, group: (words: Borrowed<string[]>) => Map<string, string[]>, joinAll: (parts: Borrowed<string[]>, by: string) => string, keep: (words: string[]) => i32, note: (entry: MutablyBorrowed<{ name: string, count: i32 }>) => { name: string, count: i32 }, splitAt: (text: string, by: string) => string[] }} */ (
		require("./tables")
	);

/**
 * @param {string} text a text
 * @returns {string} its parts, turned
 */
function turned(text) {
	const parts = splitAt(text, ",");
	/** @type {Mutable<string[]>} */
	const out = [];
	for (let i = parts.length - 1; i >= 0; i--) out.push(parts[i]);
	return joinAll(out, "-");
}

/**
 * @param {i32} count how many
 * @returns {string} what is left of them
 */
function filled(count) {
	/** @type {Mutable<i32[]>} */
	const values = [];
	for (let i = 0; i < count; i++) values.push(i);
	const more = new Set([7, 8]);
	const size = addAll(values, more);
	let out = `${String(size)}:`;
	for (const value of values) out += `${String(value)},`;
	return out;
}

/**
 * @param {string} name a name
 * @returns {string} what its entry becomes
 */
function noted(name) {
	/** @type {Mutable<Entry>} */
	const entry = { name, count: 1 };
	const first = note(entry);
	const second = note(entry);
	return `${first.name}${String(first.count)}${second.name}${String(second.count)}${String(entry.count)}`;
}

/**
 * @param {Borrowed<string[]>} words words
 * @returns {string} them, by their first letter
 */
function grouped(words) {
	const groups = group(words);
	let out = "";
	for (const [letter, all] of groups) out += `${letter}${String(all.length)}`;
	return out;
}

/**
 * @param {i32} count how many
 * @returns {i32} how many dynamic code has
 */
function given(count) {
	/** @type {Mutable<string[]>} */
	const words = [];
	for (let i = 0; i < count; i++) words.push(`w${String(i)}`);
	return keep(words);
}

/**
 * @returns {string} what it has of the tables
 */
function tables() {
	let out = KINDS.first + KINDS.second;
	for (const row of ROWS) for (const text of row) out += text;
	for (const [name, count] of COUNTS) out += name + String(count);
	for (const pair of PAIRS) out += pair.name + String(pair.places.length);
	return out;
}

/**
 * @param {i32} count how many
 * @param {(rows: Borrowed<i32[][]>) => string[]} read what reads them
 * @returns {string} what that gives
 */
function readRows(count, read) {
	/** @type {Mutable<i32[][]>} */
	const rows = [];
	for (let i = 0; i < count; i++) rows.push([i, i * 2]);
	const names = read(rows);
	let out = "";
	for (const name of names) out += `<${name}>`;
	return out;
}

/**
 * @param {MutablyBorrowed<i32[]>} values numbers
 * @param {(values: Borrowed<i32[]>, at: i32) => boolean} test tells which stay as they are
 * @returns {void}
 */
function zeroUnless(values, test) {
	for (let i = 0; i < values.length; i++) {
		if (!test(values, i)) values[i] = 0;
	}
}

class LentError extends Error {
	/**
	 * @param {string} message what went wrong
	 */
	constructor(message) {
		super(message);
		this.name = "LentError";
	}
}

/**
 * @param {() => void} run what may throw
 * @returns {string} what it threw
 */
function kindOf(run) {
	try {
		run();
	} catch (err) {
		if (err instanceof LentError) return `own ${err.message}`;
		if (err instanceof RangeError) return `range ${err.message}`;
		throw new LentError("another");
	}
	return "none";
}

/**
 * @param {i32} by a number
 * @returns {string} what closures given by their names make of texts
 */
function named(by) {
	let count = 0;
	let out = "";
	for (let i = 0; i < 2; i++) {
		/** @type {(text: string) => string} */
		const wrap = (text) => {
			count += by;
			return `${text}${String(i)}`;
		};
		out += apply(wrap, "x");
	}
	return out + String(count);
}

class Bus {
	constructor() {
		/** @type {((name: string, value: i32) => void) | undefined} */
		this.first = undefined;
		/** @type {((name: string, value: i32) => void) | undefined} */
		this.last = undefined;
		/** @type {((name: string) => boolean) | undefined} */
		this.filter = undefined;
	}

	/**
	 * @param {(name: string, value: i32) => void} listener what is told first
	 * @returns {void}
	 */
	on(listener) {
		this.first = listener;
	}

	/**
	 * @param {(name: string, value: i32) => void} listener what is told last
	 * @returns {void}
	 */
	then(listener) {
		this.last = listener;
	}

	/**
	 * @param {{ filter: ((name: string) => boolean) | undefined, limit: i32 }} options what it does
	 * @returns {i32} the limit
	 */
	setOptions(options) {
		const { limit } = options;
		this.filter = options.filter;
		return limit;
	}

	/**
	 * @param {string} name a name
	 * @param {i32} value a value
	 * @returns {i32} how many were told
	 */
	tell(name, value) {
		if (this.filter !== undefined && !this.filter(name)) return 0;
		let count = 0;
		if (this.first !== undefined) {
			this.first(name, value);
			count++;
		}
		if (this.last !== undefined) {
			this.last(name, value);
			count++;
		}
		return count;
	}
}

module.exports = {
	Bus,
	LentError,
	filled,
	given,
	grouped,
	kindOf,
	named,
	noted,
	readRows,
	tables,
	turned,
	zeroUnless
};
