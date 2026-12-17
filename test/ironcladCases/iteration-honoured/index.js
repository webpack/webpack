"use strict";

// Changes collected during the loop and applied after it, a copy iterated
// instead, and a loop left early change nothing the loop still reads.
module.exports.run = () => {
	/** @type {Mutable<number[]>} */
	const chunks = [1, 2, 3, 4];
	/** @type {Mutable<number[]>} */
	const removed = [];
	for (const chunk of chunks) {
		if (chunk % 2 === 0) removed.push(chunk);
	}
	for (const chunk of removed) chunks.splice(chunks.indexOf(chunk), 1);
	for (const chunk of [...chunks]) chunks.push(chunk);
	for (const chunk of chunks) {
		if (chunk > 1) break;
	}
	chunks.length = 0;
};
