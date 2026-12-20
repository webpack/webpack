"use strict";

/**
 * @param {number=} size the number of unmatched underscore groups
 * @returns {string} a paragraph with invalid underscore closers
 */
exports.source = (size) => `${"_a _b_c ".repeat(size === undefined ? 64 : size)}\n`;
