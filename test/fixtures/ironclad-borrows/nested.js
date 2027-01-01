"use strict";

// Writes into nested fields: Rust's `&` is deep, so each through a shared
// borrow or an owner not declared mutable is refused, as `nested.rs` is.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Inner {
	constructor() {
		/** @type {i32} */
		this.size = 0;
	}

	/**
	 * @returns {void}
	 */
	bump() {
		this.size += 1;
	}
}

class Outer {
	constructor() {
		this.inner = new Inner();
		/** @type {i32[]} */
		this.list = [0];
	}
}

/**
 * @param {MutablyBorrowed<Inner>} inner an inner
 * @returns {void}
 */
function grow(inner) {
	inner.size += 1;
}

/**
 * @param {Borrowed<Outer>} b an outer, lent
 * @returns {void}
 */
function writeNested(b) {
	b.inner.size = 1;
}

/**
 * @param {Borrowed<Outer>} b an outer, lent
 * @returns {void}
 */
function writeNestedItem(b) {
	b.list[0] = 1;
}

/**
 * @param {Borrowed<Outer>} b an outer, lent
 * @returns {void}
 */
function callNestedMut(b) {
	b.inner.bump();
}

/**
 * @param {Borrowed<Outer>} b an outer, lent
 * @returns {void}
 */
function lendNested(b) {
	grow(b.inner);
}

/**
 * @returns {void}
 */
function ownNested() {
	const o = new Outer();
	o.inner.size = 1;
}

/**
 * @returns {void}
 */
function ownNestedItem() {
	const o = new Outer();
	o.list[0] = 1;
}

/**
 * @returns {void}
 */
function ownNestedLend() {
	const o = new Outer();
	grow(o.inner);
}

/**
 * @param {MutablyBorrowed<Outer>} b an outer, lent writable
 * @returns {void}
 */
function allMut(b) {
	b.inner.size = 1;
	b.list[0] = 1;
	b.inner.bump();
	grow(b.inner);
}

/**
 * @param {Borrowed<Outer>} b an outer, lent
 * @returns {i32} what it holds
 */
function readNested(b) {
	return b.inner.size + b.list.length;
}

/**
 * @returns {void}
 */
function owned() {
	ownNested();
	ownNestedItem();
	ownNestedLend();
}

module.exports = {
	Outer,
	allMut,
	callNestedMut,
	lendNested,
	owned,
	readNested,
	writeNested,
	writeNestedItem
};
