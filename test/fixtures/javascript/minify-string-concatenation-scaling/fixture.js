"use strict";

/**
 * @param {number=} size how many names and strings to join
 * @returns {string} a string joined from names and strings
 */
module.exports.source = (size) => {
	const count = size === undefined ? 4 : size;
	const chain = Array.from({ length: count }, (_, i) => `a+"s${i}"+`).join("");
	return `function join(a,b){return ${chain}b}console.log(join("x","y"),join(1,2));`;
};
