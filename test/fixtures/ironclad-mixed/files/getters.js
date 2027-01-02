/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Borrowed, i32, Mutable } from "../../../../tooling/ironclad/ironclad" */

/** @type {Mutable<i32[]>} */
const all = [];

class Row {
	/**
	 * @param {i32} width how many cells it has
	 */
	constructor(width) {
		/** @type {Mutable<i32[]>} */
		this._cells = [];
		for (let i = 0; i < width; i++) this._cells.push(i * i);
		/** @type {string} */
		this.name = `row ${width}`;
		all.push(width);
	}

	/**
	 * @returns {Borrowed<i32[]>} its cells, which it keeps
	 */
	get cells() {
		return this._cells;
	}

	/**
	 * @returns {Borrowed<i32[]>} the same by a method
	 */
	listed() {
		return this._cells;
	}

	/**
	 * @returns {i32[]} new cells
	 */
	get doubled() {
		/** @type {Mutable<i32[]>} */
		const made = [];
		for (const cell of this._cells) made.push(cell * 2);
		return made;
	}

	/**
	 * @returns {[i32, string]} a new tuple
	 */
	get pair() {
		return [this._cells.length, this.name];
	}

	/**
	 * @returns {{ name: string, size: i32 }} a new record
	 */
	get shown() {
		return { name: this.name, size: this._cells.length };
	}

	/**
	 * @param {i32} cell a number
	 * @returns {void}
	 */
	push(cell) {
		this._cells.push(cell);
	}
}

/**
 * @returns {Borrowed<i32[]>} the width of each row made
 */
const widths = () => all;

class Names {
	constructor() {
		/** @type {Mutable<string[]>} */
		this.list = ["first"];
	}
}

/** @type {Mutable<Names>} */
const KEPT = new Names();

/**
 * @param {string} name a name
 * @returns {void}
 */
const addName = (name) => {
	KEPT.list.push(name);
};

/**
 * @returns {string[]} the ones the file keeps
 */
const kept = () => KEPT.list;

module.exports = { Row, addName, kept, widths };
