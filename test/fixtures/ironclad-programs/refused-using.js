"use strict";

// JavaScript drops what `using` declares at the end of its scope, whatever
// holds it then: moving it out, or dropping it early, is refused (E0505).

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @implements {Disposable} */
class Guard {
	/**
	 * @param {i32} id its number
	 */
	constructor(id) {
		this.id = id;
	}

	/** Rust's `impl Drop`. */
	[Symbol.dispose]() {}
}

class Holder {
	constructor() {
		/** @type {Guard | null} */
		this.guard = null;
	}
}

/**
 * @param {Guard} guard taken by move
 * @returns {i32} its number
 */
function take(guard) {
	const id = guard.id;
	guard[Symbol.dispose]();
	return id;
}

/**
 * @returns {Guard} rejected: returned, then dropped by `using`
 */
function returned() {
	using guard = new Guard(1);
	return guard;
}

/**
 * @returns {i32} rejected: passed where it moves
 */
function passed() {
	using guard = new Guard(2);
	return take(guard);
}

/**
 * @param {Mutable<Holder>} holder where it would be kept
 * @returns {void} rejected: stored in a field
 */
function stored(holder) {
	using guard = new Guard(3);
	holder.guard = guard;
}

/**
 * @returns {void} its caller
 */
function keep() {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	stored(holder);
}

/**
 * @returns {i32} rejected: given to a binding of the outer scope
 */
function escaped() {
	/** @type {Guard | null} */
	let kept = null;
	{
		using guard = new Guard(5);
		kept = guard;
	}
	return kept === null ? 0 : 1;
}

/**
 * @param {Borrowed<Holder>} holder lent
 * @returns {void} rejected: `using` of what another owns would drop it
 */
function lent(holder) {
	using guard = holder.guard;
}

/**
 * @returns {void} its caller
 */
function lend() {
	const holder = new Holder();
	lent(holder);
}

class Plain {
	constructor() {
		this.id = 1;
	}
}

/**
 * @returns {void} rejected: nothing to drop
 */
function plain() {
	using value = new Plain();
}

/**
 * @returns {void} rejected: dropped by hand, then again at the scope's end
 */
function droppedTwice() {
	using guard = new Guard(4);
	guard[Symbol.dispose]();
}

/**
 * @returns {void} rejected: `using` in a `for…of` head is not modelled yet
 */
function looped() {
	const guards = [new Guard(7)];
	for (using guard of guards) guard.id;
}

module.exports = {
	droppedTwice,
	escaped,
	keep,
	lend,
	looped,
	passed,
	plain,
	returned
};
