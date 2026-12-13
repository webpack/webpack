/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @typedef {"css" | "html" | "javascript"} LineTerminators */

// WHY: each spec's line terminators besides LF, CRLF counting once in all three:
// CSS Syntax §3.3 adds FF, HTML's "normalize newlines" (and XML 1.0 §2.11) a lone
// CR only, ECMAScript §12.3 LineTerminatorSequence <LS> and <PS> too.
const CSS_TERMINATORS = /\r(?!\n)|\f/g;
const HTML_TERMINATORS = /\r(?!\n)/g;
const JAVASCRIPT_TERMINATORS = /\r(?!\n)|[\u2028\u2029]/g;

/**
 * Replaces every other line terminator with `\n`, keeping each offset in place.
 * @param {string} input input
 * @param {LineTerminators} lineTerminators the language whose line terminators apply
 * @returns {string} the input whose only line terminator is `\n` (CRLF counted once)
 */
const toNewlines = (input, lineTerminators) => {
	if (lineTerminators === "css") {
		return input.includes("\r") || input.includes("\f")
			? input.replace(CSS_TERMINATORS, "\n")
			: input;
	}
	if (lineTerminators === "javascript") {
		return input.includes("\r") ||
			input.includes("\u2028") ||
			input.includes("\u2029")
			? input.replace(JAVASCRIPT_TERMINATORS, "\n")
			: input;
	}
	return input.includes("\r") ? input.replace(HTML_TERMINATORS, "\n") : input;
};

/**
 * @param {string} input input whose only line terminator is `\n`
 * @returns {number[]} where each `\n` is, in order
 */
const newlinesOf = (input) => {
	/**
	 * @type {number[]}
	 * @mut
	 */
	const newlines = [];
	let next = input.indexOf("\n");
	while (next !== -1) {
		newlines.push(next);
		next = input.indexOf("\n", next + 1);
	}
	return newlines;
};

/**
 * Line and column of an offset, for one input. A tokenizer, its parser's state
 * and a tree taken out of it may all keep the same one.
 * @shared
 */
class LocConverter {
	/**
	 * Creates an instance of LocConverter, counting lines by the language's spec.
	 * @param {string} input input
	 * @param {LineTerminators} lineTerminators the language whose line terminators apply
	 */
	constructor(input, lineTerminators) {
		/** @type {string} */
		this._input = toNewlines(input, lineTerminators);
		/** @type {number} */
		this.line = 1;
		/** @type {number} */
		this.column = 0;
		/** @type {number} */
		this.pos = 0;
		/** @type {number[] | undefined} every `\n`, in order, found on the first lookup off the start line */
		this._newlines = undefined;
		/** @type {number} where the current line starts */
		this._lineStart = 0;
		/** @type {number} the `\n` ending the current line, `-1` while unknown */
		this._lineEnd = -1;
	}

	/**
	 * The length of the text it reads positions in.
	 * @returns {number} the length
	 */
	get inputLength() {
		return this._input.length;
	}

	/**
	 * Sets `line` and `column` to those of a position: a `\n` is the last column
	 * of its own line. The `\n`s are found once, a lookup is a binary search.
	 * @param {number} pos position
	 * @returns {LocConverter} location converter
	 * @mut this
	 */
	get(pos) {
		if (this.pos === pos) return this;
		if (pos >= this._lineStart && pos <= this._lineEnd) {
			// most calls stay on the line the last one was on
			this.column = pos - this._lineStart;
			this.pos = pos;
			return this;
		}
		// one pass over the whole input: the lookups of a module reach its end
		if (this._newlines === undefined) this._newlines = newlinesOf(this._input);
		const newlines = this._newlines;
		// how many of them lie before `pos`
		let low = 0;
		let high = newlines.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (newlines[middle] < pos) low = middle + 1;
			else high = middle;
		}
		this.line = low + 1;
		this.column = low === 0 ? pos : pos - newlines[low - 1] - 1;
		this.pos = pos;
		// a position before the input is on no line the next call can reuse
		this._lineStart = pos < 0 || low === 0 ? 0 : newlines[low - 1] + 1;
		this._lineEnd = pos >= 0 && low < newlines.length ? newlines[low] : -1;
		return this;
	}
}

module.exports = LocConverter;
