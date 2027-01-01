"use strict";

// What owned code never runs stays out of the program, whatever it is made of.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../tooling/ironclad/markers" */
/** @typedef {import("./files/reader").Words} Words */

const { KIND_NAMES, readWords, countOf } = require("./files/reader");

/**
 * @param {Borrowed<Words>} words the words
 * @returns {i32} the room they take
 */
const sizeOf = (words) => words.size();

const describeWords = (text, kind) => {
	const words = readWords(text);
	return { kind, name: KIND_NAMES.get(kind), count: countOf(words), size: sizeOf(words) };
};

exports.described = () => {
	const { kind, name, count, size } = describeWords("one two three", 1);
	return [kind, name, count, size];
};
exports.empty = () => describeWords("", 2).name;
exports.unnamed = () => describeWords("four", 3).name === undefined;
