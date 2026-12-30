"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Module {
	/**
	 * @param {i32} id its id
	 * @param {i32} size its size
	 */
	constructor(id, size) {
		this.id = id;
		this.size = size;
	}
}

class Chunk {
	constructor() {
		/** @type {Module[]} */
		this.modules = [];
		/** @type {string[]} */
		this.names = [];
	}

	/**
	 * @param {Module} module a module, taken by move
	 * @returns {void}
	 */
	add(module) {
		this.modules.push(module);
	}
}

/**
 * @param {MutablyBorrowed<i32[]>} items numbers to sort in place
 * @returns {void}
 */
function insertionSort(items) {
	for (let i = 1; i < items.length; i++) {
		const value = items[i];
		let j = i - 1;
		while (j >= 0 && items[j] > value) {
			items[j + 1] = items[j];
			j--;
		}
		items[j + 1] = value;
	}
}

/**
 * @param {i32} count how many numbers
 * @param {i32} seed where they start
 * @returns {i32} a checksum of them sorted, then popped
 */
function sorted(count, seed) {
	/** @type {Mutable<i32[]>} */
	const items = [seed % 7, 3, -2];
	for (let i = 0; i < count; i++) items.push((seed * 31 + i * 17) % 101);
	insertionSort(items);
	let checksum = 0;
	for (let i = 0; i < items.length; i++) checksum = (checksum * 7 + items[i]) % 1000003;
	while (items.length > 2) checksum += items.pop();
	return checksum + items.length;
}

/**
 * @param {i32} count how many names
 * @returns {i32} what joining and popping them gives
 */
function names(count) {
	/** @type {Mutable<string[]>} */
	const list = ["a", "b"];
	for (let i = 0; i < count; i++) list.push(list[i] + list[i + 1]);
	list[0] = "zero";
	let total = list[0].length;
	while (list.length > 1) {
		const last = list.pop();
		total += last.length + last.charCodeAt(0);
	}
	return total + list.length;
}

/**
 * @param {i32} count how many modules
 * @returns {i32} what a chunk holding them adds up to
 */
function chunk(count) {
	/** @type {Mutable<Chunk>} */
	const current = new Chunk();
	for (let i = 0; i < count; i++) current.add(new Module(i, i * 3));
	current.names.push("main");
	let total = current.names.length;
	for (let i = 0; i < current.modules.length; i++) {
		total += current.modules[i].size;
	}
	return total;
}

/**
 * @param {i32} rows how many rows
 * @returns {i32} the sum of a triangle of nested arrays
 */
function triangle(rows) {
	/** @type {Mutable<i32[][]>} */
	const grid = [[1]];
	for (let row = 1; row < rows; row++) {
		/**
		 * @type {Mutable<i32[]>}
		 */
		const line = [];
		for (let column = 0; column <= row; column++) line.push(row + column);
		grid.push(line);
	}
	let total = 0;
	for (let row = 0; row < grid.length; row++) {
		for (let column = 0; column < grid[row].length; column++) {
			total += grid[row][column];
		}
	}
	return total;
}

/**
 * @param {i32} count how many
 * @returns {number} the mean of a list of floats
 */
function mean(count) {
	/** @type {Mutable<number[]>} */
	const values = [0.5];
	for (let i = 0; i < count; i++) values.push(i / 3);
	let sum = 0.0;
	for (let i = 0; i < values.length; i++) sum += values[i];
	return sum / Number(values.length);
}

module.exports = { chunk, mean, names, sorted, triangle };
