"use strict";

// Two objects pointing at each other and at nothing else: a tracing collector
// frees the pair, where reference counting would not.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const parent = /** @mut */ { children: [] };
		const child = { parent };
		parent.children.push(child);
	}
};
