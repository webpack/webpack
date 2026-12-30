"use strict";

// Errors thrown and caught: the prelude's classes and one extending them,
// `finally` on the way out, and what was live released as an error passes.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class ParseError extends SyntaxError {
	/**
	 * @param {string} message what went wrong
	 * @param {i32} at where
	 */
	constructor(message, at) {
		super(message);
		/** @type {i32} */
		this.at = at;
	}
}

/**
 * @param {i32} value a number
 * @returns {i32} it doubled, when it is not negative
 */
function checked(value) {
	if (value < 0) throw new RangeError("negative");
	return value * 2;
}

/**
 * @param {i32} value a number
 * @returns {i32} it doubled, or `-1` for what `checked` refused
 */
function caught(value) {
	try {
		return checked(value);
	} catch (_err) {
		return -1;
	}
}

/**
 * @param {i32} value a number
 * @returns {string} what was thrown, by name and message
 */
function described(value) {
	try {
		checked(value);
		return "none";
	} catch (err) {
		return err.name + ": " + err.message;
	}
}

/**
 * @param {string} text a text
 * @returns {i32} where its first `!` is, thrown as a parse error
 */
function bang(text) {
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) === 33) throw new ParseError("unexpected !", i);
	}
	return -1;
}

/**
 * @param {string} text a text
 * @returns {i32} where a parse error was, or what else happened
 */
function located(text) {
	try {
		return bang(text);
	} catch (err) {
		if (err instanceof ParseError) return err.at * 10;
		return -2;
	}
}

/**
 * @param {i32} value a number
 * @returns {i32} the steps that ran, `finally` on both ways out
 */
function steps(value) {
	let done = 0;
	try {
		try {
			checked(value);
			done += 1;
		} finally {
			done += 10;
		}
	} catch (_err) {
		done += 100;
	}
	return done;
}

/**
 * @param {i32} value a number
 * @returns {i32} it doubled; a refused one rethrown to the caller
 */
function rethrown(value) {
	try {
		return checked(value);
	} catch (err) {
		throw err;
	}
}

/**
 * @param {i32} value a number
 * @returns {i32} what `checked` gives, its error passed on
 */
function passed(value) {
	/** @type {Mutable<Int32Array>} */
	const kept = new Int32Array(4);
	kept[0] = checked(value);
	return kept[0] + kept.length;
}

/**
 * @param {i32} value a number
 * @returns {i32} what arrays owned inside `try` and out held, released either way
 */
function released(value) {
	const outer = new Int32Array(3);
	try {
		const inner = new Int32Array(2);
		const result = passed(value);
		return result + inner.length + outer.length;
	} catch (_err) {
		return -outer.length;
	}
}

/**
 * @param {i32} n how many turns
 * @param {i32} bad the turn that throws
 * @returns {i32} what the turns counted, an error caught in each
 */
function turns(n, bad) {
	let total = 0;
	for (let i = 0; i < n; i++) {
		try {
			if (i === bad) throw new Error("bad turn");
			if (i === n - 2) continue;
			total += i;
		} catch (_err) {
			total += 1000;
		}
	}
	return total;
}

/**
 * @param {i32} limit how many bumps are fine
 * @returns {i32} how far a closure counted before it threw
 */
function bumped(limit) {
	let count = 0;
	/**
	 * @returns {void}
	 */
	const bump = () => {
		count++;
		if (count > limit) throw new TypeError("too many");
	};
	try {
		for (let i = 0; i < 10; i++) bump();
	} catch (_err) {
		return count * 100;
	}
	return count;
}

class Point {
	/**
	 * @param {i32} x where
	 */
	constructor(x) {
		this.x = x;
	}
}

class Line {
	/**
	 * @param {i32} length how long
	 */
	constructor(length) {
		this.length = length;
	}
}

/**
 * @param {i32} value a number
 * @returns {i32} what `instanceof` tells, of classes with and without families
 */
function kinds(value) {
	let found = 0;
	try {
		if (value < 0) throw new ParseError("negative", value);
		throw new RangeError("positive");
	} catch (err) {
		if (err instanceof SyntaxError) found += 1;
		if (err instanceof ParseError) found += 10;
		if (err instanceof RangeError) found += 100;
	}
	const point = new Point(value);
	if (point instanceof Point) found += 1000;
	if (point instanceof Line) found += 10000;
	return found;
}

/**
 * @param {i32} n how many turns
 * @returns {i32} what turns counted, leaving an inner `try` by `continue`
 */
function nestedTurns(n) {
	let total = 0;
	try {
		for (let i = 0; i < n; i++) {
			try {
				if (i === 1) continue;
				total += i;
			} catch {
				total += 1000;
			}
			if (i === 3) throw new Error("third");
		}
	} catch {
		total += 100;
	}
	return total;
}

/**
 * @param {i32} value a number
 * @returns {i32} it; a negative one thrown to the caller as a plain error
 */
function plain(value) {
	if (value < 0) throw new Error("plain");
	return value;
}

module.exports = {
	bumped,
	kinds,
	nestedTurns,
	plain,
	caught,
	described,
	located,
	passed,
	released,
	rethrown,
	steps,
	turns
};
