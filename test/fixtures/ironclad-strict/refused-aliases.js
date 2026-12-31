"use strict";

// What a name borrows is written through another path: a name lent from that
// name, the same call's other argument, or a closure. Refused with rustc's codes.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed } from "../../../tooling/ironclad/ironclad" */

class Item {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		/** @type {i32} */
		this.id = id;
	}
}

class Box {
	constructor() {
		/** @type {Item[]} */
		this.items = [new Item(1), new Item(2)];
	}
}

/**
 * @returns {i32} an id
 */
const throughName = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const { items } = box;
	const first = items[0];
	box.items = []; // refused: E0506
	return first.id;
};

/**
 * @param {Borrowed<Item[]>} items the box's items
 * @param {MutablyBorrowed<Box>} box the box
 * @returns {i32} an id
 */
const empty = (items, box) => {
	box.items = [];
	return items[0].id;
};

/**
 * @returns {i32} an id
 */
const inOneCall = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const { items } = box;
	return empty(items, box); // refused: E0502
};

/**
 * @returns {i32} an id
 */
const readInClosure = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const { items } = box;
	/** @returns {i32} its id */
	const read = () => items[0].id;
	box.items = []; // refused: E0506
	return read();
};

/**
 * @returns {i32} an id
 */
const writtenInClosure = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const { items } = box;
	const write = () => {
		box.items = [];
	};
	write(); // refused: E0502
	return items[0].id;
};

/**
 * @returns {i32} a sum
 */
const writtenInLoop = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const write = () => {
		box.items = [];
	};
	let sum = 0;
	for (const item of box.items) {
		write(); // refused: E0502
		sum += item.id;
	}
	return sum;
};

/**
 * @returns {i32} a number
 */
const run = () =>
	throughName() +
	inOneCall() +
	readInClosure() +
	writtenInClosure() +
	writtenInLoop();

module.exports = { run };
