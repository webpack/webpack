"use strict";

// What a method, a getter or a map lends of a plain field, read before the
// field is given another value, or where only another object's is.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed } from "../../../tooling/ironclad/ironclad" */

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
}

/** @typedef {{ id: i32, size: i32 }} Mark */

class Reader {
	constructor() {
		/** @type {string | number | Mark | null} */
		this.value = null;
		this.count = 0;
	}

	/**
	 * @returns {void}
	 */
	next() {
		this.count++;
		if (this.count === 1) this.value = "word";
		else this.value = 1;
	}

	/**
	 * @returns {i32} which word was read, each compared once the next is
	 */
	word() {
		this.next();
		const value = this.value;
		this.next();
		if (value === "other" || value === null) return 1;
		return value === "word" && this.value === 1 ? 2 : 3;
	}
}

/** @type {Mutable<Box>} */
const shelf = new Box();

/**
 * @returns {i32} a number
 */
const usedBefore = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const items = box.all();
	const count = items.length;
	box.items = [new Item(5)];
	return count + box.first().id;
};

/**
 * @returns {i32} a number
 */
const appended = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const first = box.first();
	box.items.push(new Item(3));
	return first.id + box.items.length;
};

/**
 * @returns {i32} a number
 */
const otherField = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const items = box.all();
	box.reads = 4;
	box.byId = new Map();
	return items[1].id + box.reads;
};

/**
 * @returns {i32} a number
 */
const madeMeanwhile = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const items = box.all();
	const other = new Box();
	return items[0].id + other.all().length;
};

/**
 * @returns {i32} a number
 */
const eachTurn = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	let sum = 0;
	for (let i = 0; i < 3; i++) {
		const items = box.all();
		sum += items[0].id;
		box.items = [new Item(i + 7)];
	}
	return sum;
};

/**
 * @param {boolean} replaces whether to
 * @returns {i32} a number
 */
const onOnePath = (replaces) => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const first = box.first();
	if (replaces) {
		box.items = [];
		return 3;
	}
	return first.id;
};

/**
 * @returns {i32} a number
 */
const found = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	box.byId.set(4, new Item(9));
	const item = box.find(4);
	const none = box.find(5);
	return item === undefined || none !== undefined ? 0 : item.id;
};

/**
 * @param {i32} id an id
 * @returns {i32} a number
 */
const filled = (id) => {
	/** @type {MutablyBorrowed<Item | undefined>} */
	let item = shelf.byId.get(id);
	if (item === undefined) {
		item = new Item(id);
		shelf.byId.set(id, item);
	}
	item.id++;
	return item.id;
};

/**
 * @returns {i32} a number
 */
const throughGetter = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const count = box.kept.length;
	box.items = [];
	return count + box.kept.length;
};

/**
 * @returns {i32} a number
 */
const compared = () => {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	return reader.word();
};

module.exports = {
	appended,
	compared,
	eachTurn,
	filled,
	found,
	madeMeanwhile,
	onOnePath,
	otherField,
	throughGetter,
	usedBefore
};

// call: usedBefore()
// call: appended()
// call: otherField()
// call: madeMeanwhile()
// call: eachTurn()
// call: onOnePath(true)
// call: onOnePath(false)
// call: found()
// call: filled(6)
// call: filled(6)
// call: throughGetter()
// call: compared()
// leaks
