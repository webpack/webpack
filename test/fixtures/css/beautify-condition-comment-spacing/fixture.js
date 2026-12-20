"use strict";

/**
 * @param {string} text a source comment
 * @returns {boolean} whether this comment remains in the output
 */
exports.keepSelected = (text) => / (?:note|a) /.test(text);
