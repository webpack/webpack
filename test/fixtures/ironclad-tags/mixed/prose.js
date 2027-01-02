"use strict";

// No tag of ours: another tool's, or a sentence naming one.

/**
 * Takes `@borrow list` as text, and @mut in a sentence.
 * @moved to another file
 * @param {number} value a number
 * @returns {number} it, once more
 */
const again = (value) => value + 1;

module.exports.run = (value) => again(value);
