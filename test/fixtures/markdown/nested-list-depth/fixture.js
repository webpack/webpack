"use strict";

/**
 * @param {number=} size a size the source's length is in proportion to
 * @returns {string} a list nested one level deeper on every line
 */
exports.source = (size) => {
	const depth = size === undefined ? 6 : Math.round(3 * Math.sqrt(size));
	let source = "";
	for (let i = 0; i < depth; i++) source += `${"  ".repeat(i)}- a\n`;
	return source;
};
