"use strict";

// A tag that says nothing where it is: refused, as it would be ignored.

/**
 * @borrow other
 * @param {string[]} list read
 * @returns {number} how many it has
 */
const count = (list) => list.length;

/** @ironclad strict */

class Held {
	/** @drop */
	size = 1;
}

/** @unsafe */
function main() {
	const list = /** @mut */ ["a"];
	return count(list);
}

/**
 * @borrow return
 */
const given = () => main();

/** @mut lists are written into, and `@borrow other` in a sentence is prose. */
/** @type {string[]} */
const kept = [];

module.exports = { Held, given, kept, main };
