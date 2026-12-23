"use strict";

/**
 * @param {number=} n unmatched alternating delimiter widths
 * @returns {string} a paragraph with no matching deletion runs
 */
exports.source = (n = 64) => `${"a~ a~~ ".repeat(n)}\n`;
