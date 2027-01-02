"use strict";

/**
 * @param {number=} size how many comments to write
 * @returns {string} a selector and a value with a run of comments in each
 */
const source = (size) => {
	const comments = " /*c*/\n".repeat(size === undefined ? 3 : size);
	return `a${comments} {color:rgb(1,${comments}2,3)}`;
};

module.exports = { source };
