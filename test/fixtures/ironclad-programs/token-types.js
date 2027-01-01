"use strict";

// acorn's token types, as the JavaScript tokenizer declares them: options a
// call may leave out, a namespace of shared instances, and context hooks called
// with `this`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ keyword?: string, beforeExpr?: boolean, binop?: number }} KindOptions what a kind allows */

/**
 * A token's kind, kept by `kinds` and `keywords` alike.
 */
class Kind {
	/**
	 * @param {string} label how it prints
	 * @param {KindOptions=} conf what it allows
	 */
	constructor(label, conf) {
		const options = conf || {};
		this.label = label;
		/** @type {string | undefined} */
		this.keyword = options.keyword;
		this.beforeExpr = Boolean(options.beforeExpr);
		/** @type {number | null} */
		this.binop = options.binop || null;
		/** @type {((this: Reader, previous: Kind) => void) | null} */
		this.update = null;
	}
}

class Reader {
	constructor() {
		this.depth = 0;
		this.allowed = false;
	}
}

/** @type {Mutable<Record<string, ReferenceCounted<Kind>>>} */
const keywords = {};

/** @type {KindOptions} */
const beforeExpr = { beforeExpr: true };

/**
 * @param {string} name the keyword
 * @param {KindOptions=} options what it allows
 * @returns {Kind} its kind
 */
const keyword = (name, options) => {
	const conf = { ...options, keyword: name };
	const kind = new Kind(name, conf);
	keywords[name] = kind;
	return kind;
};

/** @satisfies {Mutable<Record<string, ReferenceCounted<Kind>>>} */
const kinds = {
	braceL: new Kind("{", beforeExpr),
	braceR: new Kind("}"),
	plus: new Kind("+", { beforeExpr: true, binop: 9 }),
	_in: keyword("in", { beforeExpr: true, binop: 7 }),
	_if: keyword("if")
};

/**
 * @this {Reader}
 * @param {Borrowed<Kind>} previous the kind before
 * @returns {void}
 */
function opened(previous) {
	this.depth++;
	this.allowed = previous.beforeExpr;
}

/**
 * @this {Reader}
 * @returns {void}
 */
function closed() {
	this.depth--;
}

kinds.braceL.update = opened;
kinds.braceR.update = closed;

/**
 * @param {string} text tokens, `{`, `}`, `+`, `i` for `in` and `f` for `if`
 * @returns {string} what each kind says, and where the reader ends
 */
function read(text) {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	let previous = kinds._if;
	let out = "";
	for (let i = 0; i < text.length; i++) {
		const unit = text[i];
		const kind =
			unit === "{"
				? kinds.braceL
				: unit === "}"
					? kinds.braceR
					: unit === "+"
						? kinds.plus
						: unit === "i"
							? kinds._in
							: kinds._if;
		const update = kind.update;
		if (update) update.call(reader, previous);
		const binop = kind.binop;
		out += `${kind.label}:${kind.keyword === undefined ? "-" : kind.keyword}:${binop === null ? "n" : String(binop)}:${kind.beforeExpr} `;
		previous = kind;
	}
	let found = "?";
	for (let i = 0; i < text.length; i++) {
		const kind = keywords[text[i] === "i" ? "in" : text[i]];
		if (kind !== undefined) found = kind.label;
	}
	return `${out}${reader.depth}:${reader.allowed}:${found}`;
}

module.exports = { read };
