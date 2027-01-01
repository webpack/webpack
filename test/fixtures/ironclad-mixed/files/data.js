"use strict";

/** @import { f64, i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

/** @typedef {{ name: string, count: i32, note: string | undefined }} Entry */

class Box {
	/**
	 * @param {i32} size how large it is
	 */
	constructor(size) {
		/** @type {i32} */
		this.size = size;
	}
}

class Store {
	constructor() {
		/** @type {string[]} */
		this.names = [];
		/** @type {Map<string, i32>} */
		this.counts = new Map();
	}

	/**
	 * @param {string[]} names what it has from here on
	 * @returns {void}
	 */
	setNames(names) {
		this.names = names;
	}

	/**
	 * @param {Map<string, i32>} counts what it has from here on
	 * @returns {i32} how many it had
	 */
	setCounts(counts) {
		const before = this.counts.size;
		this.counts = counts;
		return before;
	}

	/**
	 * @param {string} name a name
	 * @returns {i32} its count, `-1` for none
	 */
	countOf(name) {
		const count = this.counts.get(name);
		return count === undefined ? -1 : count;
	}

	/**
	 * @returns {string} all names
	 */
	joined() {
		let out = "";
		for (const name of this.names) out += `${name};`;
		return out;
	}
}

/**
 * @param {Borrowed<Map<string, f64>>} table numbers by name
 * @returns {f64} their sum, each times its place
 */
function weigh(table) {
	let total = 0.5;
	let place = 1;
	for (const [name, value] of table) {
		total += value * place + name.length;
		place++;
	}
	return total;
}

/**
 * @param {MutablyBorrowed<Map<string, i32>>} counts how often each word is there
 * @param {Borrowed<string[]>} words words
 * @returns {void}
 */
function countAll(counts, words) {
	for (const word of words) {
		const known = counts.get(word);
		counts.set(word, known === undefined ? 1 : known + 1);
	}
	counts.delete("gone");
}

/**
 * @param {MutablyBorrowed<Set<i32>>} seen numbers
 * @param {i32} limit those below go
 * @returns {boolean} whether one went
 */
function sieve(seen, limit) {
	const had = seen.delete(limit);
	seen.add(limit * 2);
	return had;
}

/**
 * @param {Borrowed<Set<string>>} names names
 * @returns {string[]} them, longer ones only
 */
function longOf(names) {
	/** @type {Mutable<string[]>} */
	const out = [];
	for (const name of names) if (name.length > 2) out.push(name);
	return out;
}

/**
 * @param {Borrowed<Entry>} entry an entry
 * @returns {string} it
 */
function show(entry) {
	const { note } = entry;
	return `${entry.name}=${String(entry.count)}${note === undefined ? "" : note}`;
}

/**
 * @param {MutablyBorrowed<Entry>} entry an entry
 * @param {i32} by what is added
 * @returns {void}
 */
function bump(entry, by) {
	entry.count += by;
	entry.note = "bumped";
}

/**
 * @param {string} name a name
 * @param {i32} count a count
 * @returns {Entry} an entry of those
 */
function entryOf(name, count) {
	return { name, count, note: undefined };
}

/**
 * @param {string} text words
 * @returns {Map<string, Entry>} an entry for each, by word
 */
function indexOf(text) {
	/** @type {Mutable<Map<string, Entry>>} */
	const out = new Map();
	let from = 0;
	for (let i = 0; i <= text.length; i++) {
		if (i < text.length && text.charAt(i) !== " ") continue;
		const word = text.slice(from, i);
		from = i + 1;
		out.set(word, { name: word, count: out.size, note: undefined });
	}
	return out;
}

/**
 * @param {Borrowed<Entry[]>} entries entries
 * @returns {i32} all counts together
 */
function totalOf(entries) {
	let total = 0;
	for (const entry of entries) total += entry.count;
	return total;
}

/**
 * @param {MutablyBorrowed<Map<string, i32[]>>} groups numbers by name
 * @param {string} name one of them
 * @param {i32} value what is added
 * @returns {i32} how many that has
 */
function addTo(groups, name, value) {
	/** @type {MutablyBorrowed<i32[]> | undefined} */
	const group = groups.get(name);
	if (group === undefined) {
		groups.set(name, [value]);
		return 1;
	}
	group.push(value);
	return group.length;
}

/**
 * @param {i32[][]} rows numbers, which it takes over
 * @returns {i32[][]} them, each row with its length behind
 */
function widen(rows) {
	/** @type {Mutable<i32[][]>} */
	const own = rows;
	for (let i = 0; i < own.length; i++) own[i].push(own[i].length);
	return own;
}

/**
 * @param {i32} count how many
 * @returns {Box[]} boxes
 */
function boxes(count) {
	/** @type {Mutable<Box[]>} */
	const out = [];
	for (let i = 0; i < count; i++) out.push(new Box(i + 1));
	return out;
}

/**
 * @param {Borrowed<Box[]>} all boxes
 * @returns {i32} their sizes together
 */
function sizeOf(all) {
	let size = 0;
	for (const box of all) size += box.size;
	return size;
}

/**
 * @param {MutablyBorrowed<Box[]>} all boxes
 * @returns {void}
 */
function grow(all) {
	for (let i = 0; i < all.length; i++) all[i].size *= 2;
	all.push(new Box(100));
}

/**
 * @param {Borrowed<Set<i32>> | null} marks marks there may be none of
 * @param {Borrowed<string[]>=} names names it may leave out
 * @returns {i32} how many there are
 */
function countOf(marks, names) {
	let count = names === undefined ? -10 : names.length;
	if (marks !== null) {
		for (const mark of marks) count += mark * 100;
	}
	return count;
}

/**
 * @param {i32} size how many
 * @returns {Uint16Array} their squares
 */
function squares(size) {
	/** @type {Mutable<Uint16Array>} */
	const out = new Uint16Array(size);
	for (let i = 0; i < size; i++) out[i] = i * i;
	return out;
}

/**
 * @param {boolean} isThere whether there is one
 * @returns {Entry | undefined} an entry
 */
function maybe(isThere) {
	return isThere ? { name: "there", count: 1, note: "!" } : undefined;
}

/**
 * @param {MutablyBorrowed<i32[]>} values numbers
 * @param {(value: i32) => i32} change what each becomes
 * @returns {void}
 */
function mapAll(values, change) {
	for (let i = 0; i < values.length; i++) values[i] = change(values[i]);
}

/**
 * @param {MutablyBorrowed<i32[]>} values numbers
 * @returns {void}
 */
function stopAt(values) {
	for (let i = 0; i < values.length; i++) {
		if (values[i] < 0) throw new RangeError(`negative at ${String(i)}`);
		values[i]++;
	}
}

const BASE = 3;
const LIMIT = BASE * 4 + 1;
const WORDS = ["one", "two", "three"];
/** @type {Entry[]} */
const ENTRIES = [
	{ name: "a", count: 1, note: undefined },
	{ name: "b", count: LIMIT, note: "last" }
];
/** @type {Map<string, i32[]>} */
const TABLE = new Map([
	["x", [1, 2]],
	["y", []]
]);
const NAMES = new Set(["p", "q"]);

module.exports = {
	Box,
	ENTRIES,
	LIMIT,
	NAMES,
	Store,
	TABLE,
	WORDS,
	addTo,
	boxes,
	bump,
	countAll,
	countOf,
	entryOf,
	grow,
	indexOf,
	longOf,
	mapAll,
	maybe,
	show,
	sieve,
	sizeOf,
	squares,
	stopAt,
	totalOf,
	weigh,
	widen
};
