"use strict";

/** @import { Borrowed, Mutable } from "../../../../tooling/ironclad/ironclad" */

/**
 * @template T
 */
class List {
	constructor() {
		/** @type {T[]} */
		this.items = [];
	}

	/**
	 * @param {T} item an item
	 * @returns {void}
	 */
	add(item) {
		this.items.push(item);
	}

	/**
	 * @template R
	 * @param {(item: T) => R} fn what gives an item for each
	 * @returns {List<R>} a list of those
	 */
	map(fn) {
		/** @type {Mutable<List<R>>} */
		const list = new List();
		for (const item of this.items) list.add(fn(item));
		return list;
	}
}

class Shape {
	/**
	 * @param {number} size its size
	 */
	constructor(size) {
		/** @type {number} */
		this.size = size;
	}

	/**
	 * @template R
	 * @param {(size: number) => R} fn what reads its size
	 * @returns {R} what that gives
	 */
	read(fn) {
		return fn(this.size);
	}
}

class Square extends Shape {
	/**
	 * @template R
	 * @param {(size: number) => R} fn what reads its area
	 * @returns {R} what that gives
	 */
	read(fn) {
		return fn(this.size * this.size);
	}
}

/**
 * @param {Borrowed<Shape>} shape any shape
 * @returns {number} what its class reads
 */
const area = (shape) => shape.read((size) => size);

/**
 * @returns {number} a number each generic method adds to
 */
const main = () => {
	/** @type {Mutable<List<number>>} */
	const list = new List();
	list.add(1);
	list.add(20);
	const texts = list.map((item) => `${item}`);
	const word = new Square(2).read((size) => `<${size}>`);
	return (
		texts.items[1].length * 1000 +
		area(new Square(3)) * 100 +
		area(new Shape(3)) * 10 +
		word.length
	);
};

module.exports = { main };
