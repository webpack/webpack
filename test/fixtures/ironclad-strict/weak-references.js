"use strict";

// `WeakReference<T>` is Rust's `Weak<T>`: a field pointing back at what holds
// its object keeps nothing alive, moves nothing and leaks nothing.

// call: family(3)
// call: path("a/b/c")
// call: detached(2)
// call: repointed(4)
// call: held(5)
// call: siblings(3)
// call: compared(1)
// call: inherited(2)
// call: made(3)
// call: walked(4)

/** @import { Borrowed, i32, Mutable, RefCell, WeakReference } from "../../../tooling/ironclad/ironclad" */

class Module {
	/**
	 * @param {i32} id its id
	 * @param {string} name its name
	 */
	constructor(id, name) {
		/** @type {i32} */
		this.id = id;
		/** @type {string} */
		this.name = name;
		/** @type {WeakReference<Module> | null} */
		this.parent = null;
		/** @type {Module[]} */
		this.children = [];
	}

	/**
	 * @param {Mutable<Module>} child what it holds from here on
	 * @returns {void}
	 */
	add(child) {
		child.parent = this;
		this.children.push(child);
	}

	/**
	 * @returns {i32} how many hold it, by their own field
	 */
	depth() {
		return this.parent === null ? 0 : this.parent.depth() + 1;
	}

	/**
	 * @returns {string} the names from the root down
	 */
	path() {
		return this.parent === null
			? this.name
			: `${this.parent.path()}/${this.name}`;
	}

	/**
	 * @returns {Module | null} what holds it
	 */
	owner() {
		return this.parent;
	}
}

class Entry extends Module {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		super(id, "entry");
		/** @type {i32} */
		this.runs = id;
	}
}

/**
 * @param {i32} count how many children
 * @returns {i32} what they read of their parent
 */
const family = (count) => {
	/** @type {Mutable<Module>} */
	const parent = new Module(7, "parent");
	for (let i = 0; i < count; i++) parent.add(new Module(i, `child ${i}`));
	let sum = 0;
	for (const child of parent.children) {
		if (child.parent !== null) sum += child.parent.id * child.id;
	}
	return sum * 10 + parent.children.length;
};

/**
 * @param {string} text names, by slashes
 * @returns {string} the path of the innermost, and how deep it is
 */
const path = (text) => {
	/** @type {Mutable<Module>} */
	const root = new Module(0, "root");
	/** @type {Mutable<Module>} */
	let at = root;
	for (const name of text.split("/")) {
		/** @type {Mutable<Module>} */
		const next = new Module(1, name);
		at.add(next);
		at = next;
	}
	return `${at.path()} ${at.depth()}`;
};

/**
 * @param {i32} id an id
 * @returns {i32} what is left once a child lets go of its parent
 */
const detached = (id) => {
	/** @type {Mutable<Module>} */
	const parent = new Module(id, "parent");
	/** @type {Mutable<Module>} */
	const child = new Module(id + 1, "child");
	parent.add(child);
	child.parent = null;
	parent.children = [];
	return child.id * 10 + (child.parent === null ? 1 : 0);
};

/**
 * @param {i32} id an id
 * @returns {string} each parent a child has had
 */
const repointed = (id) => {
	/** @type {Mutable<Module>} */
	const first = new Module(id, `first ${id}`);
	/** @type {Mutable<Module>} */
	const second = new Module(id, `second ${id}`);
	/** @type {Mutable<Module>} */
	const child = new Module(1, "child");
	child.parent = first;
	const one = child.path();
	child.parent = second;
	child.parent = child.parent;
	const two = child.path();
	return `${one} ${two}`;
};

/**
 * @param {i32} id an id
 * @returns {i32} what a name for the parent reads, once the field points elsewhere
 */
const held = (id) => {
	/** @type {Mutable<Module>} */
	const child = new Module(1, "child");
	/** @type {Mutable<Module>} */
	const parent = new Module(id, "parent");
	child.parent = parent;
	const up = child.parent;
	child.parent = null;
	const again = child.owner();
	return (up === null ? 0 : up.id) + (again === null ? 100 : 0);
};

/**
 * @param {i32} count how many
 * @returns {i32} how many a child finds beside it
 */
const siblings = (count) => {
	/** @type {Mutable<Module>} */
	const parent = new Module(0, "parent");
	for (let i = 0; i < count; i++) parent.add(new Module(i, "child"));
	const first = parent.children[0];
	return first.parent === null ? -1 : first.parent.children.length;
};

/**
 * @param {i32} id an id
 * @returns {boolean} whether a child knows its parent
 */
const compared = (id) => {
	/** @type {Mutable<Module>} */
	const parent = new Module(id, "parent");
	/** @type {Mutable<Module>} */
	const child = new Module(id, "child");
	parent.add(child);
	return child.parent === parent && child.owner() === parent;
};

/**
 * @param {i32} id an id
 * @returns {i32} what a subclass's instance, held as its base, gives
 */
const inherited = (id) => {
	/** @type {Mutable<Entry>} */
	const entry = new Entry(id);
	entry.add(new Module(1, "child"));
	const [child] = entry.children;
	const up = child.parent;
	return (up === null ? 0 : up.id * 10) + entry.runs;
};

/**
 * @param {i32} count how many
 * @returns {i32} what is counted over modules made and let go in turn
 */
const made = (count) => {
	let sum = 0;
	for (let i = 0; i < count; i++) {
		/** @type {Mutable<Module>} */
		const parent = new Module(i, `parent ${i}`);
		/** @type {Mutable<Module>} */
		const child = new Module(i, `child ${i}`);
		parent.add(child);
		child.add(new Module(i, `grandchild ${i}`));
		const [below] = child.children;
		sum += below.depth() + below.path().length;
	}
	return sum;
};

/**
 * @param {i32} count how deep
 * @returns {i32} the sum of the ids from the innermost up
 */
const walked = (count) => {
	/** @type {Mutable<Module>} */
	const root = new Module(1, "root");
	/** @type {Mutable<Module>} */
	let last = root;
	for (let i = 0; i < count; i++) {
		/** @type {Mutable<Module>} */
		const next = new Module(i, "next");
		last.add(next);
		last = next;
	}
	let sum = 0;
	/** @type {Module | null} */
	let at = last;
	while (at !== null) {
		sum += at.id;
		at = at.parent;
	}
	return sum;
};

module.exports = {
	compared,
	detached,
	family,
	held,
	inherited,
	made,
	path,
	repointed,
	siblings,
	walked
};
