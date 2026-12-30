"use strict";

// The HTML tokenizer's field shapes: strings a class holds, and a table
// made on first use, `undefined` until then.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Reader {
	constructor() {
		this._source = "";
		this._lastName = "";
		/** @type {Int32Array | undefined} */
		this._seen = undefined;
		this._reads = 0;
	}

	/**
	 * @param {string} input the input
	 * @returns {void}
	 */
	reset(input) {
		this._source = input;
		this._lastName = "";
		this._seen = undefined;
	}

	/**
	 * @param {i32} start where a name starts
	 * @param {i32} end where it ends
	 * @returns {i32} how often a name of that length and first unit was read before
	 */
	read(start, end) {
		this._lastName = this._source.slice(start, end);
		if (this._seen === undefined) {
			this._seen = new Int32Array(32);
		}
		const slot = (end - start + this._source.charCodeAt(start)) & 31;
		const before = this._seen[slot];
		this._seen[slot] = before + 1;
		this._reads++;
		return before;
	}

	/**
	 * @returns {i32} the last name's length, plus a mark when nothing was seen yet
	 */
	last() {
		return this._lastName.length + (this._seen !== undefined ? 0 : 1000);
	}
}

class Holder {
	constructor() {
		/** @type {Reader | undefined} */
		this.reader = undefined;
		/** @type {string[] | undefined} */
		this.names = undefined;
		/** @type {Map<string, i32> | undefined} */
		this.counts = undefined;
		/** @type {Set<i32> | undefined} */
		this.seen = undefined;
	}

	/**
	 * @returns {i32} which fields are set, as bits, after setting some and clearing one
	 */
	fill() {
		this.reader = new Reader();
		this.names = ["a", "b"];
		this.counts = new Map();
		this.seen = new Set([1]);
		this.names = undefined;
		return (
			(undefined === this.reader ? 0 : 1) +
			(this.names === undefined ? 0 : 2) +
			(this.counts !== undefined ? 4 : 0) +
			(undefined !== this.seen ? 8 : 0)
		);
	}
}

/**
 * @returns {i32} the fields a holder sets, released with it
 */
function holder() {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	return holder.fill();
}

/**
 * @param {string} input words split by spaces
 * @returns {i32} what reading each word gives, and what the reader keeps
 */
function readWords(input) {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	let total = reader.last();
	reader.reset(input);
	let start = 0;
	for (let i = 0; i <= input.length; i++) {
		if (i === input.length || input.charCodeAt(i) === 32) {
			if (i > start) total = total * 3 + reader.read(start, i);
			start = i + 1;
		}
	}
	return total + reader.last() * 7 + reader._reads;
}

/**
 * @param {string} input a text
 * @returns {i32} what an unread reader gives after a reset, then a read
 */
function resetTwice(input) {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	reader.reset(input);
	const first = input.length > 0 ? reader.read(0, 1) : 0;
	reader.reset("again");
	return first * 100 + reader.last();
}

/**
 * @param {"warning" | "error"} severity how bad a problem is
 * @returns {i32} its weight
 */
function weight(severity) {
	return severity === "error" ? 2 : 1;
}

module.exports = { holder, readWords, resetTwice, weight };
