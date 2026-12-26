"use strict";

/**
 * @returns {string} a billion-laughs subset whose innermost entity is markup, long enough that the expansion budget ends at about 1000 of it
 */
const source = () => {
	let subset = '<!ENTITY l0 "&m;">';
	for (let i = 1; i < 10; i++) {
		subset += `<!ENTITY l${i} "${`&l${i - 1};`.repeat(10)}">`;
	}
	return `<!DOCTYPE r [<!ENTITY m "<m a='${"x".repeat(1000)}'/>">${subset}]><r>&l9;</r>`;
};

/**
 * @param {string[]} values the parse's tree lines, and its errors
 * @returns {{ children: number[], bounded: boolean }} how many children each top-level node has, and whether every count stays under 2 ** 20
 */
const childCounts = (values) => {
	/** @type {number[]} */
	const children = [];
	// Depth 1 is a top-level node, depth 2 one of its children.
	for (const line of values[0].split("\n")) {
		const depth = /^ */.exec(line)[0].length / 2;
		if (depth === 1) children.push(0);
		else if (depth === 2) children[children.length - 1]++;
	}
	return {
		children,
		bounded: children.every((count) => count < 1 << 20)
	};
};

module.exports = { childCounts, source };
