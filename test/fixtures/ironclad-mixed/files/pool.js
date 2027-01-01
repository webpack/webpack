"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Mutable } from "../../../../tooling/ironclad/markers" */

class Item {
	/**
	 * @param {i32} value its value
	 */
	constructor(value) {
		/** @type {i32} */
		this.value = value;
	}
}

class Pool {
	constructor() {
		/** @type {Item | null} */
		this.item = null;
	}
}

/** @type {Mutable<Pool>} */
const POOL = new Pool();

/**
 * @param {i32} value a value
 * @returns {void}
 */
function fill(value) {
	POOL.item = new Item(value);
}

/**
 * @param {(value: i32) => void} run told of the value, while that is borrowed
 * @returns {i32} the value
 */
function visit(run) {
	const item = POOL.item;
	if (item === null) return 0;
	run(item.value);
	return item.value;
}

module.exports = { fill, visit };
