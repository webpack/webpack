"use strict";

// A method passed as a value, `this.scan(this.readWord)`, then called on an
// instance by `read.call(this, …)`, as the parser's TypeScript readers are.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

class Scanner {
	/**
	 * @param {string} text what it reads
	 */
	constructor(text) {
		/** @type {string} */
		this.text = text;
		/** @type {i32} */
		this.pos = 0;
		/** @type {i32} */
		this.tries = 0;
	}

	/**
	 * Runs a reader, putting the position back after it.
	 * @param {(this: Scanner, from: i32) => i32} read the reader
	 * @returns {i32} where it stopped, -1 where it read nothing
	 * @mut this
	 */
	scan(read) {
		const pos = this.pos;
		this.tries++;
		const end = read.call(this, pos);
		this.pos = pos;
		return end;
	}

	/**
	 * @param {i32} from where to start
	 * @returns {i32} the end of the word there, -1 where there is none
	 * @mut this
	 */
	readWord(from) {
		while (this.pos < this.text.length && this.text.charCodeAt(this.pos) !== 32) {
			this.pos++;
		}
		return this.pos === from ? -1 : this.pos;
	}

	/**
	 * @param {i32} from where to start
	 * @returns {i32} the end of the spaces there, -1 where there are none
	 * @mut this
	 */
	readSpaces(from) {
		while (this.pos < this.text.length && this.text.charCodeAt(this.pos) === 32) {
			this.pos++;
		}
		return this.pos === from ? -1 : this.pos;
	}

	/**
	 * @returns {string} each piece's kind, then how many scans ran
	 * @mut this
	 */
	split() {
		let out = "";
		while (this.pos < this.text.length) {
			const word = this.scan(this.readWord);
			if (word >= 0) {
				out += "w";
				this.pos = word;
				continue;
			}
			this.pos = this.scan(this.readSpaces);
			out += "_";
		}
		return `${out} ${this.tries}`;
	}
}

/**
 * @param {string} text words and spaces
 * @returns {string} each piece's kind, then how many scans ran
 */
const pieces = (text) => {
	/** @mut */
	const scanner = new Scanner(text);
	return scanner.split();
};

module.exports = { pieces };
