"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */
/** @import { Node } from "./tree" */

/**
 * @param {Borrowed<Node>} first a node
 * @returns {i32} the sum from there on
 */
function sumOf(first) {
	return first.next === null ? first.value : first.value + sumOf(first.next);
}

/**
 * @param {Borrowed<i32[]>} values numbers
 * @returns {i32} their sum
 */
function total(values) {
	let sum = 0;
	for (let i = 0; i < values.length; i++) sum += values[i];
	return sum;
}

module.exports = { sumOf, total };
