"use strict";

// Two classes with a field of one name, a `RefCell<T>` in one alone: each is written
// as its own class declares it, `&self` for the cell and `&mut self` for the other.

// call: written()

/** @import { Mutable, RefCell } from "../../../tooling/ironclad/ironclad" */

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

class Extended extends Plain {
	/**
	 * @returns {void}
	 */
	replace() {
		this.held.list = [1];
		this.log = [1, 2, 3, 4];
	}
}

class Outer {
	constructor() {
		/** @type {WithCells} */
		this.cells = new WithCells();
	}

	/**
	 * @returns {void}
	 */
	note() {
		this.cells.held.list = [7, 7, 7, 7];
	}
}

/**
 * @returns {number} a number
 */
const written = () => {
	const cells = new WithCells();
	cells.note();
	/** @type {Mutable<Extended>} */
	const plain = new Extended();
	plain.write();
	plain.writeNamed();
	const before = plain.held.list.length;
	plain.replace();
	const outer = new Outer();
	outer.note();
	return (
		cells.held.list.length +
		before * 10 +
		plain.log.length * 100 +
		outer.cells.held.list.length * 1000 +
		plain.many[0].list.length * 10000
	);
};

module.exports = { written };
