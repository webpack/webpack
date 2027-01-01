"use strict";

// The class of a lent value is no part of what is lent: `new` may take it.

class Column {
	/**
	 * @param {number} length how many entries it holds
	 */
	constructor(length) {
		this.length = length;
	}
}

/**
 * @template {{ length: number }} T
 * @param {Borrowed<T>} column lent for the call
 * @returns {T} one of its class, twice as long
 */
const grow = (column) =>
	new /** @type {new (length: number) => T} */ (column.constructor)(
		column.length * 2
	);

module.exports.run = () => {
	for (let i = 1; i < 4; i++) {
		const bytes = grow(new Uint8Array(i));
		const column = grow(new Column(i));
		if (!(bytes instanceof Uint8Array) || bytes.length !== i * 2) {
			throw new Error("a typed array's class");
		}
		if (!(column instanceof Column) || column.length !== i * 2) {
			throw new Error("a class's own instance");
		}
	}
};
