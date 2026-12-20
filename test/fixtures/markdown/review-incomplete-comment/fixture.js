"use strict";

/**
 * @param {number=} size the number of incomplete openers
 * @returns {string} a paragraph containing incomplete HTML
 */
exports.source = (size) => `*${"<!-- ".repeat(size === undefined ? 64 : size)}x*\n`;
