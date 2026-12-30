"use strict";

/**
 * @param {i32} count how deep
 * @param {string} text any
 * @returns {number} how deep it was
 */
const deep = (count, text) =>
	count <= 0 ? text.length : deep(count - 1, text) + 1;

const show = (make) => {
	try {
		return make();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};

exports.deep = () => [
	deep(20, "abc"),
	deep(20.5, "abc"),
	deep(20, ["a"]),
	show(() => deep(1e6, "abc")),
	show(() => deep(1e6, ["abc"])),
	show(() => deep(1e6 + 0.5, ["abc"]))
];
