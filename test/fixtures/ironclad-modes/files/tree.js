"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

// `lists.js` borrows a `Node`, which makes it owned here.

class Node {
	/**
	 * @param {i32} value its value
	 */
	constructor(value) {
		/** @type {i32} */
		this.value = value;
		/** @type {Node | null} */
		this.next = null;
	}
}

/**
 * @param {Node} node a node
 * @returns {i32} its value
 */
const take = (node) => node.value;

/**
 * @param {i32} value a value
 * @returns {string} a text of it
 */
const textOf = (value) => Object.entries({ value }).join(" ");

const { sumOf } = require("./lists");

const describe = (node) => ({ text: textOf(node.value), own: take(node) });

module.exports = { Node, describe, sumOf, textOf };
