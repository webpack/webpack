"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable } from "../../../../tooling/ironclad/markers" */

const { KIND_NAMES, Words } = require("./words");

/**
 * Counts what it is given.
 * @overload
 * @param {Borrowed<Words>} words words
 * @returns {i32} how many
 */
/**
 * @overload
 * @param {null} words none
 * @returns {i32} none
 */
/**
 * @param {any} words words
 * @returns {number} how many
 */
const countAny = (words) => (words === null ? 0 : words.list.length);

/**
 * @param {Borrowed<Words>} words words
 * @returns {i32} how many
 */
const countOf = (words) => words.list.length;

/**
 * @param {string} text a text
 * @returns {Words} its words
 */
const readWords = (text) => {
	/** @type {Mutable<Words>} */
	const words = new Words();
	for (const word of text.split(" ")) {
		if (word !== "") words.add(word);
	}
	return words;
};

/**
 * @param {Borrowed<Words>} words words
 * @returns {string} them printed
 */
const printWords = (words) => require("./printer").print(words);

module.exports = { KIND_NAMES, Words, countAny, countOf, printWords, readWords };
