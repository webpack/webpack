"use strict";

// Records kept in pools across uses, one `@overload` copy of `acquire` per
// kind, each lending the pool's record back, as the parser's node records are.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

class Base {
	/**
	 * @param {i32} start where
	 */
	constructor(start) {
		/** @type {i32} */
		this.start = start;
	}
}

class A extends Base {
	/**
	 * @param {i32} start where
	 */
	constructor(start) {
		super(start);
		/** @type {i32} */
		this.a = 1;
	}

	/**
	 * @param {i32} start where
	 * @returns {void}
	 * @mut this
	 */
	reset(start) {
		this.start = start;
	}
}

class B extends Base {
	/**
	 * @param {i32} start where
	 */
	constructor(start) {
		super(start);
		/** @type {i32} */
		this.b = 2;
	}

	/**
	 * @param {i32} start where
	 * @returns {void}
	 * @mut this
	 */
	reset(start) {
		this.start = start;
	}
}

/**
 * @template R
 * @typedef {object} Pool records kept across uses
 * @property {R[]} records the records
 * @property {i32} depth how many are in use
 */

/** @type {Mutable<Pool<A>>} */
const AS = { records: [], depth: 0 };
/** @type {Mutable<Pool<B>>} */
const BS = { records: [], depth: 0 };

/**
 * @overload
 * @param {MutablyBorrowed<Pool<A>>} pool the pool
 * @param {typeof A} Record what a new record is
 * @param {i32} start where
 * @returns {A} the record
 */
/**
 * @overload
 * @param {MutablyBorrowed<Pool<B>>} pool the pool
 * @param {typeof B} Record what a new record is
 * @param {i32} start where
 * @returns {B} the record
 */
/**
 * @template {{ reset: (start: i32) => void }} R
 * @param {MutablyBorrowed<Pool<R>>} pool the pool
 * @param {new (start: i32) => R} Record what a new record is
 * @param {i32} start where
 * @returns {R} the record
 */
const acquire = (pool, Record, start) => {
	const depth = pool.depth++;
	/** @bm */
	const record = pool.records[depth];
	if (record === undefined) return (pool.records[depth] = new Record(start));
	record.reset(start);
	return record;
};

/**
 * @param {i32} n how many
 * @returns {string} starts
 */
const use = (n) => {
	let out = "";
	for (let i = 0; i < n; i++) {
		const a = acquire(AS, A, i);
		const b = acquire(BS, B, i * 2);
		out += `${a.start}:${a.a} ${b.start}:${b.b} `;
	}
	AS.depth = 0;
	BS.depth = 0;
	out += `${acquire(AS, A, 9).start} ${AS.records.length}`;
	AS.depth = 0;
	return out;
};

// Each pool fills as the program starts, which keeps its records.
use(3);

module.exports = { use };
