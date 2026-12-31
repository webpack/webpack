"use strict";

// A field no cell holds is written only through `&mut`, whatever another class
// types a field of its name.

/** @import { Borrowed, RefCell } from "../../../tooling/ironclad/ironclad" */

class Inner {
	constructor() {
		/** @type {number[]} */
		this.list = [1];
	}
}

class WithCells {
	constructor() {
		/** @type {RefCell<Inner>} */
		this.held = new Inner();
		/** @type {RefCell<number[]>} */
		this.log = [];
	}

	/**
	 * @returns {void}
	 */
	note() {
		this.held.list = [1, 2, 3];
		this.log.push(1);
	}
}

class Plain {
	constructor() {
		/** @type {Inner} */
		this.held = new Inner();
		/** @type {number[]} */
		this.log = [];
		/** @type {Inner[]} */
		this.many = [new Inner()];
	}

	/**
	 * @returns {void}
	 */
	write() {
		this.held.list = [4, 5];
		this.log.push(1);
		this.many[0].list.push(2);
	}

	/**
	 * @returns {void}
	 */
	writeNamed() {
		const { held } = this;
		held.list.push(9);
	}
}

/**
 * @param {Borrowed<WithCells>} cells only read, but for its cells
 * @param {Borrowed<Plain>} plain only read
 * @returns {void}
 */
const both = (cells, plain) => {
	cells.note();
	plain.write(); // refused: E0596
};

/**
 * @returns {number} a number
 */
const run = () => {
	const cells = new WithCells();
	const plain = new Plain();
	both(cells, plain);
	plain.writeNamed(); // refused: E0596
	return plain.log.length;
};

module.exports = { run };
