"use strict";

// A callee that borrows leaves the caller its value, as `fn f(x: &T)` does.

/**
 * @param {Borrowed<{ name: string }>} chunk the chunk to read
 * @returns {string} its name
 */
const nameOf = (chunk) => chunk.name;

module.exports.run = () => {
	const chunk = { name: "main" };
	nameOf(chunk);
	void chunk.name;
};
