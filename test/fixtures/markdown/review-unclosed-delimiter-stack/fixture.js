"use strict";

/**
 * @param {number=} size the number of delimiter openers
 * @returns {string} a paragraph with unmatched delimiter openers
 */
exports.source = (size) => `${"*a ".repeat(size === undefined ? 64 : size)}b*\n`;
