"use strict";

/**
 * @param {string} comment a comment's text
 * @returns {boolean} whether it names a license
 */
const license = (comment) => comment.includes("@license");

module.exports = {
	license
};
