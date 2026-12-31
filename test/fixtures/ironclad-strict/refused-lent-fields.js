"use strict";

// What is lent of a plain field, by a method, a getter, a function, a map or a
// `Shared` instance, read once the field, an item or its object is gone.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, Shared, WeakReference } from "../../../tooling/ironclad/ironclad" */

class Item {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		/** @type {i32} */
		this.id = id;
		/** @type {i32[]} */
		this.sizes = [id, id];
	}

	/**
	 * @returns {Borrowed<i32[]>} its sizes
	 */
	all() {
		return this.sizes;
	}
}

class Box {
	constructor() {
		/** @type {Item[]} */
		this.items = [new Item(1), new Item(2)];
		/** @type {Map<i32, Item>} */
		this.byId = new Map();
		/** @type {i32} */
		this.reads = 0;
	}

	/**
	 * @returns {Borrowed<Item[]>} its items
	 */
	all() {
		return this.items;
	}

	/**
	 * @returns {Borrowed<Item>} its first item
	 */
	first() {
		return this.items[0];
	}

	/**
	 * @param {i32} id an id
	 * @returns {Borrowed<Item | undefined>} the item it is kept by
	 */
	find(id) {
		return this.byId.get(id);
	}

	/**
	 * @returns {Item[]} its items
	 */
	get kept() {
		return this.items;
	}

	/**
	 * @returns {void}
	 */
	clear() {
		this.items = [];
	}

	/**
	 * @param {i32} reads how often it was read
	 * @returns {this} itself
	 */
	read(reads) {
		this.reads = reads;
		return this;
	}

	/**
	 * @returns {i32} an id
	 */
	clearsItself() {
		const items = this.all();
		this.clear(); // refused: E0502
		return items[0].id;
	}
}

/**
 * @typedef {object} Hooks
 * @property {(id: i32) => void} seen called with an id, by the host
 */
/** @typedef {{ id: i32, size: i32 }} Mark */

class Reader {
	constructor() {
		/** @type {string | number | Mark | null} */
		this.value = { id: 3, size: 4 };
	}

	/**
	 * @returns {void}
	 */
	next() {
		this.value = 1;
	}

	/**
	 * @returns {i32} an id
	 */
	readsOn() {
		const value = this.value;
		this.next(); // refused: E0502
		return typeof value === "object" && value !== null ? value.id : 0;
	}
}

/** @implements {Shared} */
class Pool {
	constructor() {
		/** @type {Item[]} */
		this.items = [new Item(1)];
	}
}

class Node {
	constructor() {
		/** @type {WeakReference<Node> | null} */
		this.parent = null;
		/** @type {i32[]} */
		this.sizes = [1];
	}
}

/** @type {Mutable<Box>} */
const shelf = new Box();
/** @type {Mutable<Item[]>} */
const LIST = [new Item(1)];
/** @type {Node | null} */
let root = null;

/**
 * @returns {Borrowed<Item[]>} the shelf's items
 */
const shelved = () => shelf.items;

/**
 * @returns {Box} a new box, which the method gives back
 */
const chained = () => new Box().read(3); // refused: E0507

/**
 * @param {Borrowed<Map<i32, Item>>} items items
 * @returns {Item} the first
 */
const ownedOf = (items) => /** @type {Item} */ (items.get(1)); // refused: E0507

/**
 * @returns {void}
 */
const empty = () => {
	shelf.items = [];
	LIST.shift();
};

/**
 * @param {MutablyBorrowed<Box>} box a box
 * @returns {void}
 */
const emptied = (box) => {
	box.items.pop();
};

/**
 * @param {Box} box a box
 * @returns {i32} how many items it has
 */
const take = (box) => box.items.length;

/**
 * @returns {i32} a number
 */
const replaced = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const items = box.all();
	box.items = []; // refused: error[E0506]: cannot assign to `Box.items` because it is borrowed
	return items[0].id;
};

/**
 * @returns {i32} a number
 */
const popped = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const first = box.first();
	box.items.pop(); // refused: E0502
	return first.id;
};

/**
 * @returns {i32} a number
 */
const inCallee = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const first = box.first();
	emptied(box); // refused: E0502
	return first.id;
};

/**
 * @returns {i32} a number
 */
const throughGetter = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const items = box.kept;
	box.items = []; // refused: E0506
	return items[0].id;
};

/**
 * @returns {i32} a number
 */
const throughFunction = () => {
	const items = shelved();
	empty(); // refused: E0502
	return items[0].id;
};

/**
 * @returns {i32} a number
 */
const readDirectly = () => {
	const first = shelf.items[0];
	empty(); // refused: E0502
	return first.id;
};

/**
 * @returns {i32} a number
 */
const ofModuleList = () => {
	const first = LIST[0];
	empty(); // refused: E0502
	return first.id;
};

/**
 * @returns {i32} a number
 */
const lentOfLent = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const sizes = box.first().all();
	box.items = []; // refused: E0506
	return sizes[0];
};

/**
 * @returns {i32} a number
 */
const mapped = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	box.byId.set(1, new Item(3));
	const item = box.find(1);
	if (item === undefined) return 0;
	box.byId.delete(1); // refused: E0502
	return item.id;
};

/**
 * @returns {i32} a number
 */
const moved = () => {
	const box = new Box();
	const items = box.all();
	const count = take(box); // refused: E0505
	return items[0].id + count;
};

/**
 * @returns {i32} a number
 */
const reassigned = () => {
	/** @type {Mutable<Box>} */
	let box = new Box();
	const items = box.all();
	box = new Box(); // refused: E0506
	return items[0].id;
};

/**
 * @returns {i32} a number
 */
const outlived = () => {
	const outer = new Box();
	let items = outer.all();
	{
		const inner = new Box();
		items = inner.all(); // refused: E0597
	}
	return items[0].id;
};

/**
 * @returns {i32} a number
 */
const takenAway = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const items = box.all();
	{
		const taken = box.items; // refused: E0506
		box.items = [];
		if (taken.length === 0) return 0;
	}
	return items[0].id;
};

/**
 * @returns {i32} a number
 */
const nextTurn = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const other = new Box();
	let items = other.all();
	let sum = 0;
	for (let i = 0; i < 2; i++) {
		sum += items[0].id;
		box.items = [new Item(i)]; // refused: E0506
		items = box.all();
	}
	return sum;
};

/**
 * @returns {i32} a number
 */
const byAnotherHolder = () => {
	/** @type {Mutable<Pool>} */
	const pool = new Pool();
	/** @type {Mutable<Pool>} */
	const holder = pool;
	const first = pool.items[0];
	holder.items = []; // refused: E0506
	return first.id;
};

/**
 * @returns {i32} a number
 */
const throughWeak = () => {
	root = new Node();
	/** @type {Mutable<Node>} */
	const node = new Node();
	node.parent = root;
	if (node.parent === null) return 0;
	const sizes = node.parent.sizes; // refused: E0716
	root = null;
	return sizes[0];
};

/**
 * @param {Hooks} hooks what the host is told
 * @returns {i32} a number
 */
const inHost = (hooks) => {
	const first = shelf.items[0];
	hooks.seen(first.id); // refused: E0502
	return first.id;
};

/**
 * @returns {i32} a number
 */
const boxed = () => {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	return reader.readsOn();
};

/**
 * @returns {i32} a number
 */
const clearsItself = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	return box.clearsItself() + chained().reads + ownedOf(box.byId).id;
};

module.exports = {
	boxed,
	byAnotherHolder,
	clearsItself,
	inCallee,
	inHost,
	lentOfLent,
	mapped,
	moved,
	nextTurn,
	ofModuleList,
	outlived,
	popped,
	readDirectly,
	reassigned,
	replaced,
	takenAway,
	throughFunction,
	throughGetter,
	throughWeak
};
