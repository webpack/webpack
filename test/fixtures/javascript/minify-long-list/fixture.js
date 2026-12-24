"use strict";

/**
 * @param {string} item what each item of the list reads
 * @param {number} count how many items the list holds
 * @returns {string} a program passing the list to a call
 */
const list = (item, count) =>
	`console.log([${Array.from({ length: count }, () => item).join(",")}].length);`;

module.exports.list = list;

/**
 * @param {number=} count how many numbers the list holds
 * @returns {string} a list of numbers
 */
module.exports.source = (count) => list("7", count === undefined ? 20 : count);
