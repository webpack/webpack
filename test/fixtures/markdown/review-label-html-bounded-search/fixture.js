"use strict";

/**
 * @param {number=} n unmatched bracket/HTML fragments
 * @returns {string} the review's unterminated processing-instruction paragraph
 */
exports.source = (n = 2) => `${"[<? x ".repeat(n)}\n`;
