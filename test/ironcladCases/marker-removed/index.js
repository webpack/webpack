"use strict";

// Ownership is written as a type: each tag that once said it is refused,
// wherever it sits, with the type that replaced it.

/**
 * @borrow input
 * @bm output
 * @outlives 'a 'b
 * @param {{ size: number }} input read
 * @param {{ size: number }} output written
 */
const fill = (input, output) => {
	output.size = input.size;
};

/**
 * @param {Mutable<number[]>} list taken over
 */
const empty = (list) => {
	list.length = 0;
};

/** @shared @drop */
class Node {}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @mut */
		const list = [new Node()];
		/** @cell @once @m */
		const done = () => list.length;
		empty([1]);
		fill({ size: done() }, { size: i });
	}
};
