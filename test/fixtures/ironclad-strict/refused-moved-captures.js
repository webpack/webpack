"use strict";

// What a `Move<F>` closure takes over is not borrowed then, nor used after: rustc's codes.

/** @import { Move, Mutable } from "../../../tooling/ironclad/ironclad" */

class Inner {
	constructor() {
		/** @type {number[]} */
		this.list = [1];
	}
}

class Holder {
	constructor() {
		/** @type {(() => number) | null} */
		this.kept = null;
	}
}

/**
 * @param {() => number} read called twice
 * @returns {number} a number
 */
const twice = (read) => read() + read();

/**
 * @returns {number} a number
 */
const freed = () => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	const inner = new Inner();
	const { list } = inner;
	holder.kept = /** @type {Move<() => number>} */ (
		() => inner.list.length // refused: E0505
	);
	holder.kept = null;
	return list[0];
};

/**
 * @returns {number} a number
 */
const held = () => {
	const inner = new Inner();
	const { list } = inner;
	/**
	 * @returns {number} how many
	 */
	const count = /** @type {Move<() => number>} */ (
		() => inner.list.length // refused: E0505
	);
	return count() + list.length;
};

/**
 * @returns {number} a number
 */
const usedAfter = () => {
	const inner = new Inner();
	/**
	 * @returns {number} how many
	 */
	const count = /** @type {Move<() => number>} */ (() => inner.list.length);
	return count() + inner.list.length; // refused: E0382
};

/**
 * @returns {number} a number
 */
const inLoop = () => {
	const inner = new Inner();
	let sum = 0;
	for (let i = 0; i < 2; i++) {
		sum += twice(
			/** @type {Move<() => number>} */ (
				() => inner.list.length // refused: E0382
			)
		);
	}
	return sum;
};

/**
 * @returns {number} a number
 */
const run = () => freed() + held() + usedAfter() + inLoop();

module.exports = { run };
