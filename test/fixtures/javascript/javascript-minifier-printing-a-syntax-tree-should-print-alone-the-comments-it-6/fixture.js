"use strict";

/**
 * @param {import("estree").Node} node the node it stands by
 * @param {{ value: string }} comment a comment
 * @returns {boolean} whether it is kept
 */
module.exports.keepComment = (node, comment) => /keep/.test(comment.value);
