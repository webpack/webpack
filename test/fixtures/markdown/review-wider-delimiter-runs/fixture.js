"use strict";

/**
 * @param {number=} size the number of unmatched runs per paragraph
 * @returns {string} paragraphs whose wider runs have narrower fallback openers
 */
exports.source = (size) => {
    const width = size === undefined ? 64 : size;
    return ["**", "***", "****", "__", "___", "____"].map(marker => `${marker}a `.repeat(width)).join("\n\n") + "\n";
};
