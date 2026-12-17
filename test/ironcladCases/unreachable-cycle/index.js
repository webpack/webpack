"use strict";

// Two objects pointing at each other and at nothing else: a tracing collector
// frees the pair, where reference counting would not.
/** @typedef {{ children: { parent: Parent }[] }} Parent */

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<Parent>} */
		const parent = { children: [] };
		const child = { parent };
		parent.children.push(child);
	}
};
