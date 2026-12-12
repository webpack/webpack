"use strict";

/**
 * @param {number=} columns table width
 * @returns {string} a table with one character per cell
 */
exports.source = (columns) => {
    const width = columns === undefined ? 64 : columns;
    return `${Array(width).fill("a").join("|")}\n${Array(width).fill("-").join("|")}\n`;
};
