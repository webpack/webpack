"use strict";

/**
 * @param {number=} n deletion and attention spans in one paragraph
 * @returns {string} a paragraph whose suffix must be resolved once
 */
exports.source = (n = 64) => `*z* ${"~~a *b~~ c*d* ".repeat(n)}\n`;

/**
 * @param {number=} n unmatched alternating delimiter widths
 * @returns {string} a paragraph with no matching deletion runs
 */
exports.unmatched = (n = 64) => `${"a~ a~~ ".repeat(n)}\n`;
