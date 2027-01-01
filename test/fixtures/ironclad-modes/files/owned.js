"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Mutable } from "../../../../tooling/ironclad/markers" */

// Owned whole, and uses both parts of another file.

const { sumOf } = require("./lists");
const { Node, textOf } = require("./tree");

/**
 * @param {i32} count how many
 * @returns {i32} the sum of that many nodes
 */
function chain(count) {
	/** @type {Mutable<Node>} */
	let first = new Node(0);
	for (let i = 1; i < count; i++) {
		/** @type {Mutable<Node>} */
		const next = new Node(i);
		next.next = first;
		first = next;
	}
	return sumOf(first);
}

/**
 * @param {i32} value a value
 * @returns {string} a text of it, which plain code writes
 */
function shown(value) {
	return textOf(value);
}

module.exports = { chain, shown };
