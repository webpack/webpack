"use strict";

// What the JavaScript parser does around its options and records: settings
// derived from another file's typedef, word matchers compiled as sets, pools
// of a generic typedef set aside and put back, a getter caching in a symbol
// slot, `Pick`, a record keyed by numbers and `x === true` of `bool | "never"`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */
/** @import { Settings, Words } from "./parser-pools-words.js" */

const {
	editionOf,
	releaseWords,
	wordsMatcher
} = require("./parser-pools-words");

/** @type {{ 5: string, "5module": string, 6: string }} */
const KEYWORDS = {
	5: "if else var",
	"5module": "if else var import export",
	6: "if else var let const class"
};

class Scanner {
	/**
	 * @param {Borrowed<Partial<Settings>>} given what a caller gave
	 * @param {boolean} module whether the source is a module
	 */
	constructor(given, module) {
		const edition = editionOf(given);
		/** @type {Words} */
		this.keywords = wordsMatcher(
			edition >= 6
				? KEYWORDS[6]
				: module
					? KEYWORDS["5module"]
					: KEYWORDS[5]
		);
		/** @type {boolean} */
		this.reserved = given.reserved === true;
	}
}

/**
 * @param {string} text space-separated words
 * @param {i32} edition the edition, or `0` for the latest
 * @param {boolean} module whether the source is a module
 * @param {boolean} reserved whether reserved words are allowed
 * @returns {string} each word, `!` after a keyword, then `*` when reserved words are allowed
 */
const scan = (text, edition, module, reserved) => {
	/** @type {Mutable<Partial<Settings>>} */
	const given = { edition: edition === 3 ? 3 : 5, reserved };
	if (edition === 0) given.edition = "latest";
	const scanner = new Scanner(given, module);
	const again = new Scanner(given, module);
	let out = scanner.keywords === again.keywords ? "" : "?";
	for (const word of text.split(" ")) {
		out += scanner.keywords.test(word) ? `${word}! ` : `${word} `;
	}
	return scanner.reserved ? `${out}*` : out;
};

class Slot {
	/**
	 * @param {i32} start where it starts
	 */
	constructor(start) {
		this.start = start;
	}

	/**
	 * @param {i32} start where it starts
	 */
	reset(start) {
		this.start = start;
	}
}

/**
 * @template R
 * @typedef {object} Pool records kept across uses, one per depth
 * @property {R[]} records the records, by depth
 * @property {number} depth how many are in use
 */

/** @type {Mutable<Pool<Slot>>} */
const SLOTS = { records: [], depth: 0 };

/**
 * @typedef {object} SavedSlots the records a nested use set aside
 * @property {Slot[]} records the records
 * @property {number} depth how many were in use
 */

/**
 * @param {i32} start where the record starts
 * @returns {i32} where the record for the next depth starts, once cleared
 */
const acquire = (start) => {
	const depth = SLOTS.depth++;
	/** @type {MutablyBorrowed<Slot>} */
	const record = SLOTS.records[depth];
	if (record === undefined) {
		SLOTS.records.push(new Slot(start));
		return start;
	}
	record.reset(start);
	return record.start;
};

/**
 * @returns {SavedSlots} what `restore` puts back
 */
const setAside = () => {
	const records = SLOTS.records;
	SLOTS.records = [];
	return { records, depth: SLOTS.depth };
};

/**
 * @param {SavedSlots} saved what `setAside` set aside
 */
const restore = (saved) => {
	SLOTS.records = saved.records;
	SLOTS.depth = saved.depth;
};

/**
 * @param {i32} count how many records to take, each nesting the last
 * @returns {string} each record's start, then how many are pooled, set aside and back
 */
const pooled = (count) => {
	let out = "";
	for (let i = 0; i < count; i++) out += `${acquire(i * 10)} `;
	const saved = setAside();
	out += `${SLOTS.records.length} `;
	out += `${acquire(7)} ${SLOTS.records.length} `;
	restore(saved);
	out += `${SLOTS.records.length} ${SLOTS.depth}`;
	SLOTS.depth = 0;
	return out;
};

/** @satisfies {CompiledAs<symbol, [i32, i32] | undefined>} */
const kSpan = Symbol("span");

class Mark {
	/**
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 */
	constructor(start, end) {
		this.start = start;
		this.end = end;
	}

	/**
	 * Read once, then kept in a slot: the same pair each read.
	 * @returns {[i32, i32]} where it starts and ends
	 */
	get span() {
		if (this[kSpan] === undefined) this[kSpan] = [this.start, this.end];
		return this[kSpan];
	}
}

/**
 * @param {i32} start where it starts
 * @param {i32} end where it ends
 * @returns {string} the span, read twice, and whether both reads gave one pair
 */
const spans = (start, end) => {
	const mark = new Mark(start, end);
	const first = mark.span;
	const second = mark.span;
	return `${first[0]} ${first[1]} ${second[1]} ${first === second}`;
};

/**
 * @typedef {object} Box
 * @property {i32} width how wide
 * @property {i32} height how tall
 * @property {string} label what it says
 */

/** @typedef {Pick<Box, "width" | "label">} Tag */

/**
 * @param {i32} width how wide
 * @param {string} label what it says
 * @returns {string} the tag it makes
 */
const tagged = (width, label) => {
	/** @type {Tag} */
	const tag = { width, label };
	return `${tag.label}:${tag.width}`;
};

/**
 * Lets go of the pools and word lists, which stay between calls.
 */
const release = () => {
	releaseWords();
	SLOTS.records = [];
	SLOTS.depth = 0;
};

module.exports = { pooled, release, scan, spans, tagged };
