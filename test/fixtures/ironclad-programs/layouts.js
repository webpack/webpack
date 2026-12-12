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
 * @typedef {{ type: typeof MARK, text: string, closing?: boolean }} MarkToken
 * @cell closing marked through the token a reader is lent, as Rust's `Cell`
 */
/** @typedef {{ type: i32 }} EndToken */
/** @typedef {WordToken | MarkToken | EndToken} Token */
/** @typedef {{ type: number, text: string, span: Span, closing: boolean }} MutableToken */

/**
 * @param {WordToken | MarkToken} token a word or a mark: one of the layout's members
 * @returns {string} its text
 * @borrow token
 */
const textOf = (token) => token.text;

/**
 * @param {Token} token a token
 * @returns {token is MarkToken} whether it is a mark
 * @borrow token
 */
const isMark = (token) => token.type === MARK;

/**
 * @param {Token} token a token
 * @returns {void}
 * @borrow token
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
 * @param {Token} token a token
 * @returns {string} what it reads as
 * @borrow token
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
	/** @mut */
	/** @type {MutableToken} */
	const reused = {
		type: END,
		text: "",
		span: { start: 0, count: 0 },
		closing: false
	};
	let out = "";
	/** @mut */
	/** @type {string[]} */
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

module.exports = { tokens };
