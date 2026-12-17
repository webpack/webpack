"use strict";

// A union of object types, compiled as one layout of every member's fields,
// as the HTML parser's tokens: one reused object stands for any member.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

const WORD = 1;
const MARK = 2;
const END = 3;

/** @typedef {{ start: number, count: number }} Span */
/** @typedef {{ type: typeof WORD, text: string, span: Span }} WordToken */
/**
 * @typedef {{ type: typeof MARK, text: string, closing?: InteriorMutable<boolean> }} MarkToken
 * `closing` is marked through the token a reader is lent, as Rust's `Cell`
 */
/** @typedef {{ type: i32 }} EndToken */
/** @typedef {WordToken | MarkToken | EndToken} Token */
/** @typedef {{ type: number, text: string, span: Span, closing: boolean}} MutableToken */

/**
 * @param {Borrowed<WordToken | MarkToken>} token a word or a mark: one of the layout's members
 * @returns {string} its text
 */
const textOf = (token) => token.text;

/**
 * @param {Borrowed<Token>} token a token
 * @returns {token is MarkToken} whether it is a mark
 */
const isMark = (token) => token.type === MARK;

/**
 * @param {Borrowed<Token>} token a token
 * @returns {void}
 */
const markClosing = (token) => {
	const mark = /** @type {MarkToken} */ (token);
	if (mark.text === "br") mark.closing = true;
};

/**
 * @param {string} part what could not be read
 * @returns {never} nothing: it always throws
 */
const refuse = (part) => {
	throw new Error(`unreadable: ${part}`);
};

/**
 * @param {Borrowed<Token>} token a token
 * @returns {string} what it reads as
 */
function describe(token) {
	if (token.type === WORD) {
		const word = /** @type {WordToken} */ (token);
		return `${word.text}@${word.span.start}+${word.span.count}`;
	}
	if (isMark(token)) {
		const mark = /** @type {MarkToken} */ (token);
		return mark.closing === true ? `/${mark.text}` : mark.text;
	}
	return "end";
}

/**
 * @param {string} text a text of words and marks
 * @param {0 | 1} spaced 1 to put a space between the parts read
 * @returns {string} each part read back through one reused token, and a copy of the first
 */
function tokens(text, spaced) {
	/** @type {Mutable<MutableToken>} */
	const reused = {
		type: END,
		text: "",
		span: { start: 0, count: 0 },
		closing: false
	};
	let out = "";
	/** @type {Mutable<string[]>} */
	const kept = [];
	for (const part of text.split(" ")) {
		if (part === "") continue;
		if (part === "!") refuse(part);
		const marked = part.startsWith("<");
		reused.type = marked ? MARK : WORD;
		reused.text = marked ? part.slice(1) : part;
		reused.closing = part.startsWith("</");
		reused.span.start = out.length;
		reused.span.count = part.length;
		if (marked) markClosing(/** @type {Token} */ (reused));
		out += describe(/** @type {Token} */ (reused));
		out += String(textOf(/** @type {Token} */ (reused)).length);
		if (spaced === 1) out += " ";
		if (kept.length === 0) {
			// A fresh member: the other members' fields are left out.
			/** @type {MarkToken} */
			const copy = { type: MARK, text: part };
			kept.push(describe(copy));
		}
	}
	reused.type = END;
	return `${out}|${describe(/** @type {Token} */ (reused))}|${kept.length === 0 ? "" : kept[0]}`;
}

/**
 * @param {Borrowed<MarkToken>} mark a mark
 * @returns {MarkToken | null} the mark without its leading `/`, `null` when nothing is left
 */
const unslashed = (mark) => {
	if (mark.text === "/") return null;
	return { ...mark, text: mark.text.slice(1) };
};

/**
 * @param {Borrowed<MarkToken>} mark a mark, given a new one in its place as the HTML parser's modes do
 * @returns {string} what it reads as
 */
const shown = (mark) => {
	if (mark.text.startsWith("/")) {
		const rest = unslashed(mark);
		if (!rest) return "none";
		mark = rest;
	}
	if (mark.text.startsWith("/")) mark = { ...mark, text: mark.text.slice(1) };
	if (mark.text === "") return "empty";
	if (mark.text === "br") mark = { ...mark, closing: true };
	return describe(mark);
};

/**
 * @param {string} text a mark's text
 * @returns {string} what it reads as without its leading slashes
 */
function marks(text) {
	/** @type {MarkToken} */
	const mark = { type: MARK, text };
	return shown(mark);
}

/** @typedef {{ parent: i32, before: i32 }} Place */

/**
 * @param {i32} parent a parent
 * @returns {Place} a new place in it
 */
const freshPlace = (parent) => ({ parent, before: 0 });

/**
 * @param {Borrowed<Place | null | undefined>} place a place, absent for none
 * @returns {i32} its parent, `-1` for none
 */
const parentOf = (place) => (place ? place.parent : -1);

/**
 * @param {Borrowed<Place | null>} place a place, `null` for none
 * @returns {i32} its parent, read where `undefined` is taken too
 */
const passed = (place) => parentOf(place);

/**
 * @param {Place=} place a place moved in, a new one when left out
 * @returns {i32} its parent and a new place's, read through a temporary
 */
const placed = (place) => {
	const chosen = place || freshPlace(7);
	return chosen.parent * 100 + passed(chosen) * 10 + parentOf(freshPlace(3));
};

/**
 * @param {i32} given a parent, `0` to leave the place out
 * @returns {i32} what the place reads as
 */
function places(given) {
	return given === 0 ? placed() : placed({ parent: given, before: 0 });
}

class Tree {
	constructor() {
		/** @type {Place} */
		this.shared = { parent: 0, before: 0 };
	}
}

// One place every insertion reuses, as the HTML parser's `S._sharedPlace`.
/** @type {Mutable<Tree>} */
const TREE = new Tree();

/**
 * @param {i32} parent a parent
 * @returns {Place} the shared place, lent back as Rust's `&'static mut Place`
 */
const sharedAt = (parent) => {
	const tree = TREE;
	tree.shared.parent = parent;
	return tree.shared;
};

/**
 * @param {i32} parent a parent
 * @returns {Place} what `sharedAt` lends back
 */
const chosenAt = (parent) => sharedAt(parent);

/**
 * @param {i32} parent a parent, negative for none
 * @returns {Place | null} the shared place, or none, as Rust's `Option<&'static mut Place>`
 */
const sharedIf = (parent) => {
	if (parent < 0) return null;
	return sharedAt(parent);
};

/**
 * @param {Borrowed<Place>=} place a place, the shared one when left out
 * @returns {i32} its parent
 */
const placedAt = (place) => {
	const chosen = place || chosenAt(9);
	return chosen.parent;
};

/**
 * @param {i32} given a parent
 * @returns {i32} what a shared place that may be absent reads as, and one lent by a choice
 */
const pickedAt = (given) => {
	const maybe = sharedIf(given - 2);
	const first = maybe === null ? 7 : maybe.parent;
	const absent = given > 2 ? TREE.shared : undefined;
	return (
		first +
		(absent === undefined ? 10 : 20) +
		placedAt(given > 2 ? { parent: given, before: 0 } : undefined) * 100
	);
};

/**
 * @param {i32} given a parent
 * @returns {i32} what the shared place and a given one read as
 */
function shared(given) {
	const { parent: first } = chosenAt(given);
	const lent = chosenAt(given + 1);
	const second = lent.parent;
	return (
		first +
		second * 10 +
		placedAt() * 100 +
		placedAt({ parent: 4, before: 0 }) * 1000 +
		parentOf(chosenAt(5)) * 10000 +
		pickedAt(given) * 100000
	);
}

/** @typedef {{ list: i32[], total: i32 }} Pending */

class Buffer {
	constructor() {
		/** @type {Pending | null} */
		this.pending = null;
	}
}

// What is buffered between tokens, as the HTML parser's `S._pendingTableChars`.
/** @type {Mutable<Buffer>} */
const BUFFER = new Buffer();

/**
 * @param {i32} a a number
 * @param {i32} b another
 * @returns {i32} what was buffered, taken out as Rust's `take()`
 */
function buffered(a, b) {
	BUFFER.pending = { list: [a, b], total: a + b };
	/** @type {MutablyBorrowed<Pending>} */
	const pending = /** @type {Pending} */ (BUFFER.pending);
	pending.list.push(a * b);
	/** @type {Mutable<Pending>} */
	const taken = /** @type {Pending} */ (BUFFER.pending);
	BUFFER.pending = null;
	taken.list.push(0);
	return (
		taken.list.length * 100 + taken.total + (BUFFER.pending === null ? 1000 : 0)
	);
}

/** @typedef {{ size: i32, inner?: { label: string, span: Span } }} Holder */

/**
 * @param {string} label a label
 * @returns {string} two copies by a spread, each inner record cloned, as Rust's `..r.clone()`
 */
function copies(label) {
	/** @type {Holder} */
	const holder = { size: 1, inner: { label, span: { start: 1, count: 2 } } };
	/** @type {Holder} */
	const copy = { ...holder, size: 2 };
	/** @type {Holder} */
	const empty = { size: 3 };
	/** @type {Holder} */
	const none = { ...empty, size: 4 };
	const inner = /** @type {{ label: string, span: Span }} */ (holder.inner);
	const cloned = /** @type {{ label: string, span: Span }} */ (copy.inner);
	return `${copy.size}${cloned.label}${cloned.span.start}${cloned.span.count}${inner.label}${none.size}${none.inner === undefined}`;
}

module.exports = { buffered, copies, marks, places, shared, tokens };
