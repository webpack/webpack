"use strict";

// `using x = …` is Rust's `let x`: its `[Symbol.dispose]()` runs at the end
// of its block on every exit, the last declared first. Each drop writes its
// digit to a shared log, so the order compares with Node.js.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * The digits the drops wrote, in order.
 * @implements {Shared}
 */
class Log {
	constructor() {
		/** @type {i32} */
		this.order = 0;
	}

	/**
	 * @param {i32} digit what to write after the others
	 * @returns {void}
	 */
	write(digit) {
		this.order = this.order * 10 + digit;
	}
}

/** @implements {Disposable} */
class Guard {
	/**
	 * @param {Log} log where its drop writes, kept
	 * @param {i32} id its digit
	 */
	constructor(log, id) {
		this.log = log;
		this.id = id;
	}

	/**
	 * @returns {i32} its digit
	 */
	read() {
		return this.id;
	}

	/** Rust's `impl Drop`: writes its digit. */
	[Symbol.dispose]() {
		this.log.write(this.id);
	}
}

/**
 * @param {Borrowed<Guard>} guard lent
 * @returns {i32} its digit
 */
function inspect(guard) {
	return guard.read();
}

/**
 * @returns {i32} the drops' order: nested blocks, the inner first, each in reverse
 */
function nested() {
	const log = new Log();
	{
		using first = new Guard(log, 1);
		using second = new Guard(log, 2);
		{
			using third = new Guard(log, 3);
			inspect(third);
		}
		inspect(first);
		second.read();
	}
	return log.order;
}

/**
 * @param {Log} log where the drops write
 * @param {i32} flag which way out
 * @returns {i32} a guard's digit
 */
function leave(log, flag) {
	using first = new Guard(log, 1);
	if (flag > 0) {
		using second = new Guard(log, 2);
		return second.read();
	}
	using third = new Guard(log, 3);
	return third.read() + first.read();
}

/**
 * @param {i32} flag which way out
 * @returns {i32} what `leave` returned, then the drops' order
 */
function early(flag) {
	const log = new Log();
	const returned = leave(log, flag);
	return returned * 1000 + log.order;
}

/**
 * @param {Log} log where the drops write
 * @param {i32} flag whether to throw
 * @returns {void}
 */
function fail(log, flag) {
	using first = new Guard(log, 1);
	{
		using second = new Guard(log, 2);
		if (flag > 0) throw new Error("stop");
	}
	using third = new Guard(log, 3);
	third.read();
}

/**
 * @param {i32} flag whether to throw
 * @returns {i32} the drops' order, a caught throw writing `9`
 */
function thrown(flag) {
	/** @type {Mutable<Log>} */
	const log = new Log();
	try {
		fail(log, flag);
	} catch (_err) {
		log.write(9);
	}
	return log.order;
}

/**
 * @param {i32} count how many turns at most
 * @returns {i32} the drops' order, each turn's guard dropped on `continue` and `break` too
 */
function loop(count) {
	const log = new Log();
	for (let i = 1; i < count; i++) {
		using guard = new Guard(log, i);
		if (i === 2) continue;
		if (i === 4) break;
		guard.read();
	}
	return log.order;
}

/**
 * @returns {i32} the drops' order, a guard moved into `using`
 */
function movedIn() {
	const log = new Log();
	{
		const made = new Guard(log, 5);
		using held = made;
		held.read();
	}
	return log.order;
}

module.exports = { early, loop, movedIn, nested, thrown };
