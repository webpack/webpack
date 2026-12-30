"use strict";

/** @import { f32, i32, i64 } from "../../../tooling/ironclad/ironclad" */

// Modifiers TypeScript wants before `static`, as the parser keeps them.
const ACCESSIBILITY = new Set(["private", "protected", "public"]);

// Words that modify a member before its name.
const MEMBER_MODIFIER_LIST = [
	"abstract",
	"accessor",
	"async",
	"declare",
	"get",
	"override",
	"private",
	"protected",
	"public",
	"readonly",
	"set",
	"static"
];
const MEMBER_MODIFIERS = new Set(MEMBER_MODIFIER_LIST);

class Module {
	/**
	 * @param {i32} id its identifier
	 * @param {i32} size its size
	 */
	constructor(id, size) {
		this.id = id;
		this.size = size;
	}
}

class Chunk {
	constructor() {
		/** @type {Map<i32, Module>} */
		this.modules = new Map();
	}

	/**
	 * @param {Module} module a module, kept by its identifier
	 * @returns {void}
	 */
	add(module) {
		this.modules.set(module.id, module);
	}
}

/**
 * @param {string} text words split by spaces
 * @returns {i32} how many distinct words, after counting each
 */
function distinct(text) {
	/** @type {Mutable<Map<string, i32>>} */
	const counts = new Map();
	let from = 0;
	for (let i = 0; i <= text.length; i++) {
		if (i === text.length || text.charCodeAt(i) === 32) {
			const word = text.slice(from, i);
			counts.set(word, counts.has(word) ? counts.get(word) + 1 : 1);
			from = i + 1;
		}
	}
	return counts.size * 100 + counts.get("a");
}

/**
 * @param {i32} count how many numbers
 * @returns {i32} what stays after adding and deleting
 */
function churn(count) {
	/** @type {Mutable<Set<i32>>} */
	const seen = new Set([1, 2, 3, 2, 1]);
	for (let i = 0; i < count; i++) seen.add(i * 3);
	for (let i = 0; i < count; i += 2) seen.delete(i * 3);
	let found = 0;
	for (let i = 0; i < count * 3; i++) if (seen.has(i)) found++;
	return found * 1000 + seen.size;
}

/**
 * @param {number} value a number
 * @returns {boolean} whether `-0`, `0` and `NaN` are found as `Set` finds them
 */
function zeros(value) {
	/** @type {Mutable<Set<number>>} */
	const values = new Set([0, 0 / 0]);
	values.add(value);
	return values.has(-0) && values.has(0 / 0) && values.size === 3;
}

/**
 * @param {f32} value a number
 * @returns {i32} how many distinct values, `-0` and `0` as one
 */
function narrow(value) {
	/** @type {Mutable<Set<f32>>} */
	const values = new Set([Math.fround(0), Math.fround(-0)]);
	values.add(value);
	return values.size;
}

/**
 * @param {string} text a word
 * @returns {i32} the entries left after clearing a map of strings and adding one back
 */
function cleared(text) {
	/** @type {Mutable<Map<string, string>>} */
	const names = new Map([["a", text]]);
	names.set(text, "b");
	names.clear();
	names.set("c", text);
	return names.size + names.get("c").length;
}

/**
 * @param {i32} count how many keys
 * @returns {i64} the sum of the values of the kept ones
 */
function wide(count) {
	/** @type {Mutable<Map<i64, i64>>} */
	const squares = new Map();
	let total = 0n;
	for (let i = 0; i < count; i++) {
		const key = BigInt(i) * 4294967296n;
		squares.set(key, BigInt(i) * BigInt(i));
	}
	for (let i = 0; i < count; i++) total += squares.get(BigInt(i) * 4294967296n);
	squares.clear();
	return total + BigInt(squares.size);
}

/**
 * @param {i32} count how many modules
 * @returns {i32} the total size of the modules a chunk keeps, replacing and deleting some
 */
function chunk(count) {
	/** @type {Mutable<Chunk>} */
	const chunk = new Chunk();
	for (let i = 0; i < count; i++) {
		const module = new Module(i % 7, i);
		chunk.add(module);
	}
	chunk.modules.delete(3);
	let total = 0;
	for (let i = 0; i < 7; i++) {
		if (chunk.modules.has(i)) total += chunk.modules.get(i).size;
	}
	return total * 10 + chunk.modules.size;
}

/**
 * @param {string} word a word
 * @returns {i32} its kind: 1 for a keyword, 2 for a reserved word, else 0
 */
function kind(word) {
	/** @type {Map<string, i32>} */
	const kinds = new Map([
		["if", 1],
		["return", 1],
		["enum", 2],
		["await", 2]
	]);
	/** @type {Set<string>} */
	const names = new Set(["if", "return", "enum", "await"]);
	return names.has(word) ? kinds.get(word) : 0;
}

/**
 * @param {i32} count how many lists
 * @returns {i32} the total length of the lists a map keeps
 */
function nested(count) {
	/** @type {Mutable<Map<i32, string[]>>} */
	const lists = new Map();
	/** @type {string[]} */
	const words = ["one", "two", "three"];
	for (let i = 0; i < count; i++) lists.set(i % 3, ["a", words[i % 3]]);
	return lists.get(0).length + lists.get(1)[1].length + lists.size;
}

/**
 * @param {string} word a word before a member's name
 * @returns {i32} 2 for an accessibility modifier, 1 for another modifier, else 0
 */
function modifier(word) {
	if (ACCESSIBILITY.has(word)) return 2;
	return MEMBER_MODIFIERS.has(word) ? 1 : 0;
}

/**
 * @returns {i32} how many modifiers, read from the list the set was built from
 */
function modifierCount() {
	return MEMBER_MODIFIER_LIST.length * 100 + MEMBER_MODIFIERS.size;
}

/**
 * @param {i32} count how many keys
 * @param {i32} probe a key to look up
 * @returns {i32} what values a map lends give, added to where missing
 */
function lent(count, probe) {
	/** @type {Mutable<Map<i32, i32[]>>} */
	const lists = new Map();
	for (let i = 0; i < count; i++) {
		const list = lists.get(i % 2);
		if (list === undefined) {
			lists.set(i % 2, [i]);
			continue;
		}
		lists.set(i + 10, [list.length]);
	}
	const found = lists.get(probe);
	if (found === undefined) {
		lists.set(probe, [1, 2]);
		return -lists.size;
	}
	return found[0] + lists.size;
}

/**
 * @returns {Set<i32>} a new set, moved out
 */
function made() {
	return new Set([1]);
}

/**
 * @returns {boolean} a lookup in a temporary set, released when the statement ends
 */
function temporary() {
	return made().has(1);
}

/**
 * @param {string} text words
 * @returns {i32} how many groups by first letter, and how many words each held when one came
 */
function grouped(text) {
	/** @type {Mutable<Map<string, Map<string, i32>>>} */
	const groups = new Map();
	let seen = 0;
	for (const word of text.split(" ")) {
		const key = word.slice(0, 1);
		// Rust's `groups.entry(key).or_insert_with(Map::new)`.
		/** @type {MutablyBorrowed<Map<string, i32> | undefined>} */
		let group = groups.get(key);
		if (group === undefined) {
			group = new Map();
			groups.set(key, group);
		}
		if (!group.has(word)) group.set(word, word.length);
		seen += group.size;
	}
	return groups.size * 1000 + seen;
}

class Groups {
	constructor() {
		/** @type {Map<string, Map<string, i32>> | null} */
		this.byKey = null;
	}
}

/**
 * @param {string} text words
 * @returns {i32} how many words each group held when one came, the map a field that starts `null`
 */
function groupedInField(text) {
	/** @type {Mutable<Groups>} */
	const groups = new Groups();
	groups.byKey = new Map();
	let seen = 0;
	for (const word of text.split(" ")) {
		const key = word.slice(0, 1);
		/** @type {MutablyBorrowed<Map<string, i32> | undefined>} */
		let group = groups.byKey.get(key);
		if (group === undefined) {
			group = new Map();
			groups.byKey.set(key, group);
		}
		if (!group.has(word)) group.set(word, word.length);
		seen += group.size;
	}
	return seen;
}

class Book {
	constructor() {
		/** @type {((string | undefined)[] | undefined)[]} */
		this.pages = [];
	}
}

/**
 * @param {i32[]} ids ids to store a value for
 * @returns {string} what four ids read back, as the HTML parser pages its XML attribute values
 */
function paged(ids) {
	/** @type {Mutable<Book>} */
	const book = new Book();
	for (const id of ids) {
		const page = id >> 2;
		while (book.pages.length <= page) book.pages.push(undefined);
		// Rust's `pages[page].get_or_insert_with(|| vec![None; 4])`.
		/** @type {MutablyBorrowed<(string | undefined)[] | undefined>} */
		let values = book.pages[page];
		if (values === undefined) {
			// eslint-disable-next-line unicorn/no-new-array
			values = /** @type {(string | undefined)[]} */ (new Array(1 << 2));
			book.pages[page] = values;
		}
		values[id & 3] = `v${id}`;
	}
	let out = "";
	for (const id of [0, 1, 5, 9]) {
		const values = id >> 2 < book.pages.length ? book.pages[id >> 2] : undefined;
		const known = values === undefined ? undefined : values[id & 3];
		out += known === undefined ? "-" : known;
	}
	return out;
}

/**
 * @param {string} text ids written with spaces between
 * @returns {string} what `paged` reads back for them
 */
function pagedIds(text) {
	/** @type {Mutable<i32[]>} */
	const ids = [];
	for (const word of text.split(" ")) {
		if (word !== "") ids.push(Number(word));
	}
	return paged(ids);
}

module.exports = {
	pagedIds,
	grouped,
	groupedInField,
	chunk,
	churn,
	lent,
	cleared,
	distinct,
	kind,
	modifier,
	modifierCount,
	narrow,
	nested,
	temporary,
	wide,
	zeros
};
