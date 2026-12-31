"use strict";

// `ReferenceCounted<T>` of a class is Rust's `Rc<T>`: passed, stored or bound,
// it is one holder more, and the last frees it.

// call: adopted(4)
// call: shared(3)
// call: replaced(2)
// call: inherited(5)

/** @import { i32, Mutable, ReferenceCounted } from "../../../tooling/ironclad/ironclad" */

class Node {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		/** @type {i32} */
		this.id = id;
		/** @type {string} */
		this.name = `node ${id}`;
	}
}

class Leaf extends Node {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		super(id);
		/** @type {i32[]} */
		this.sizes = [id, id];
	}
}

class Owner {
	/**
	 * @param {ReferenceCounted<Node>} node what it holds with others
	 */
	constructor(node) {
		/** @type {ReferenceCounted<Node>} */
		this.node = node;
	}
}

/**
 * @param {ReferenceCounted<Node>} node one of its owners
 * @returns {i32} its id
 */
const adopt = (node) => node.id;

/**
 * @param {i32} id an id
 * @returns {i32} the id twice
 */
const adopted = (id) => {
	/** @type {ReferenceCounted<Node>} */
	const node = new Node(id);
	return adopt(node) + node.id;
};

/**
 * @param {i32} id an id
 * @returns {string} what two owners and a list of one node read
 */
const shared = (id) => {
	/** @type {ReferenceCounted<Node>} */
	const node = new Node(id);
	const first = new Owner(node);
	const second = new Owner(node);
	const list = [node, first.node, second.node];
	return `${first.node.name} ${second.node.id} ${list.length}`;
};

/**
 * @param {i32} id an id
 * @returns {i32} what is read once an owner is given another
 */
const replaced = (id) => {
	/** @type {ReferenceCounted<Node>} */
	const node = new Node(id);
	/** @type {Mutable<Owner>} */
	const owner = new Owner(node);
	const before = owner.node;
	owner.node = new Node(id + 1);
	return before.id * 10 + owner.node.id;
};

/**
 * @param {i32} id an id
 * @returns {i32} what a subclass's instance held as its base gives
 */
const inherited = (id) => {
	const leaf = new Leaf(id);
	const owner = new Owner(leaf);
	return owner.node.id + leaf.sizes[1];
};

module.exports = { adopted, inherited, replaced, shared };
