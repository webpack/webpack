"use strict";

/**
 * @param {number=} size the number of incomplete openers
 * @returns {string} a multiline paragraph containing incomplete HTML
 */
exports.source = (size) => {
    const width = size === undefined ? 64 : size;
    return `*line\ntext ${"<a ".repeat(width)}${"<!-- ".repeat(width)}x*\n`;
};
