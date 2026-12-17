"use strict";

// Rust's `Rc`: every owner reaches the same data, and none may change it, not
// a parameter it was handed to, an alias or a value reached through it (E0594
// for an assignment, E0596 for a `&mut self` method). A `@cell` field is the
// `RefCell` inside, changed through any owner.

class Node {
	constructor() {
		this.id = 0;
		/** @type {InteriorMutable<number[]>} */
		this.seen = [];
		this.children = [];
	}
}

/**
 * @param {Mutable<Node>} node another owner of the shared node
 */
const rename = (node) => {
	node.id = 1;
};

module.exports.run = () => {
	/** @type {ReferenceCounted<Node>} */
	const node = new Node();
	rename(node);
	/** @type {Mutable<Node>} */
	const alias = node;
	alias.children.push(1);
	node.seen.push(1);
};
