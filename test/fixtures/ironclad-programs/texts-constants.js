"use strict";

// String constants, typed as `Readonly` literals, and a constant no program
// reads, refused only where it is read.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @type {Readonly<"css">} */
const CSS = "css";

/** @type {Readonly<"html">} */
const HTML = "html";

/** @type {Readonly<"html">} */
const MARKUP = HTML;

/** @type {ReadonlySet<"css" | "html">} */
const KINDS = new Set([CSS, MARKUP]);

/** @type {i32} */
const UNREAD = Math.random();

// What Node.js's built-ins give, taken apart: left unread.
const {
	sep,
	posix: { delimiter }
} = require("path");

// A typed array from a list written in place: each item wrapped to a byte.
const WEIGHTS = new Uint8Array([1, 2, 300]);

/**
 * @param {i32} index which weight
 * @returns {i32} it
 */
function weight(index) {
	return WEIGHTS[index];
}

/**
 * @param {string} text a text
 * @returns {{ length: i32 }} its length, in a record the other file writes too
 */
function measured(text) {
	return { length: text.length };
}

module.exports = { CSS, KINDS, MARKUP, UNREAD, measured, weight };
