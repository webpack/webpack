"use strict";

// The HTML tokenizer's shape: a base class scans and hands each token to an
// `on*` method, which a subclass overrides.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const STATE_DATA = 0;
const STATE_TAG = 1;

class Scanner {
	constructor() {
		this._source = "";
		this._count = 0;
		this._state = STATE_DATA;
	}

	/**
	 * @param {string} input the input
	 * @param {i32} start where the text starts
	 * @param {i32} end where it ends
	 * @returns {void}
	 */
	onText(input, start, end) {}

	/**
	 * @param {string} input the input
	 * @param {i32} start where the tag starts
	 * @param {i32} end where it ends
	 * @returns {i32} where to scan on from
	 */
	onTag(input, start, end) {
		return end;
	}

	/**
	 * @returns {i32} a number no subclass changes
	 */
	describe() {
		return 1;
	}

	/**
	 * @param {string} input the input
	 * @returns {i32} how many tokens it handed on
	 */
	scan(input) {
		this._source = input;
		let pos = 0;
		while (pos < input.length) {
			if (input.charCodeAt(pos) === 60) {
				this._state = STATE_TAG;
				const close = input.indexOf(">", pos);
				const end = close === -1 ? input.length : close + 1;
				pos = this.onTag(this._source, pos, end);
			} else {
				this._state = STATE_DATA;
				const open = input.indexOf("<", pos);
				const end = open === -1 ? input.length : open;
				this.onText(this._source, pos, end);
				pos = end;
			}
			this._count++;
		}
		return this._count;
	}
}

class Counter extends Scanner {
	constructor() {
		super();
		this._state = STATE_TAG - 1;
		this.texts = 0;
		this.tags = 0;
		/** @type {i32[]} */
		this.lengths = [];
	}

	/**
	 * @param {string} input the input
	 * @param {i32} start where the text starts
	 * @param {i32} end where it ends
	 * @returns {void}
	 */
	onText(input, start, end) {
		this.texts += end - start;
		this.lengths.push(end - start);
	}

	// Written as the HTML parser writes its overrides: `number`, and no
	// `&mut self`, both taken from the method it overrides.
	/**
	 * @param {string} input the input
	 * @param {number} start where the tag starts
	 * @param {number} end where it ends
	 * @returns {number} where to scan on from
	 */
	onTag(input, start, end) {
		this.tags++;
		return super.onTag(input, start, end);
	}
}

class Upper extends Counter {
	/**
	 * @param {string} input the input
	 * @param {number} start where the text starts
	 * @param {number} end where it ends
	 */
	onText(input, start, end) {
		this.texts += 1000 + input.charCodeAt(start);
	}
}

class Plain {
	/**
	 * @returns {i32} one
	 */
	one() {
		return 1;
	}
}

class Child extends Plain {
	constructor() {
		super();
		this.two = 2;
	}
}

class Sized {
	/**
	 * @param {i32} size its size
	 */
	constructor(size) {
		this.size = size;
	}
}

class Box extends Sized {
	/**
	 * @param {i32} size its size
	 * @param {i32} depth its depth
	 */
	constructor(size, depth) {
		super(size);
		this.depth = depth;
	}
}

/**
 * @param {i32} size a size
 * @returns {i32} what constructors with and without a base's give
 */
function built(size) {
	const plain = new Plain();
	const child = new Child();
	const box = new Box(size, 3);
	return plain.one() + child.one() * 10 + child.two * 100 + box.size * 1000 + box.depth;
}

/**
 * @param {MutablyBorrowed<Scanner>} scanner any scanner
 * @returns {i32} where two tags end, each call through the same dispatch
 */
function tags(scanner) {
	return scanner.onTag("<a>", 0, 3) + scanner.onTag("<bb>", 0, 4);
}

/**
 * @returns {i32} what a subclass's tags give through its base
 */
function tagged() {
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	return tags(counter) * 10 + counter.tags;
}

/**
 * @param {MutablyBorrowed<Scanner>} scanner any scanner
 * @param {string} input the input
 * @returns {i32} what it scans
 */
function run(scanner, input) {
	return scanner.scan(input) * 100 + scanner._state;
}

/**
 * @param {string} input the input
 * @returns {i32} what a subclass counts
 */
function counted(input) {
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	counter.scan(input);
	return (
		counter.texts * 10000 +
		counter.tags * 100 +
		counter.lengths.length * 10 +
		counter.describe()
	);
}

/**
 * @param {string} input the input
 * @returns {i32} what the base class alone scans
 */
function plain(input) {
	/** @type {Mutable<Scanner>} */
	const scanner = new Scanner();
	return scanner.scan(input) + scanner.describe();
}

/**
 * @param {string} input the input
 * @returns {i32} what a second-level subclass counts, built by its parent's constructor
 */
function upper(input) {
	/** @type {Mutable<Upper>} */
	const upper = new Upper();
	upper.scan(input);
	return upper.texts + upper.tags * 7 + upper.lengths.length;
}

/**
 * @param {string} input the input
 * @returns {i32} what a subclass gives through a base-typed parameter
 */
function viaBase(input) {
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	return run(counter, input) + counter.texts;
}

/**
 * @param {string} input the input
 * @returns {i32} what a base-typed binding gives, owning a subclass with fields of its own
 */
function ownedAsBase(input) {
	/** @type {Mutable<Scanner>} */
	const scanner = new Counter();
	return scanner.scan(input);
}

module.exports = { built, counted, ownedAsBase, plain, tagged, upper, viaBase };
