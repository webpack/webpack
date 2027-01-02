/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {(value: i32) => i32} Change */

const { told } =
	/** @type {{ told: (run: (value: i32) => i32, name: string) => void }} */ (
		require("./told")
	);

/**
 * @param {i32} by a number
 * @returns {i32} what the closure counts
 */
const both = (by) => {
	let calls = 0;
	/**
	 * @param {i32} value a number
	 * @returns {i32} a number
	 */
	const add = (value) => {
		calls++;
		return value + by;
	};
	told(add, "add");
	told(add, "add");
	/**
	 * @returns {i32} a number
	 */
	const one = () => 1;
	told(one, "one");
	told(one, "one");
	told((value) => value, "in place");
	told((value) => value, "in place");
	return calls;
};

/**
 * @param {i32} count how many
 * @returns {void}
 */
const rounds = (count) => {
	for (let i = 0; i < count; i++) {
		/**
		 * @param {i32} value a number
		 * @returns {i32} a number
		 */
		const own = (value) => value + i;
		told(own, `round ${i}`);
		told(own, `round ${i}`);
		told(() => i, `new ${i}`);
	}
};

/**
 * @param {Change} run what is passed on twice
 * @param {string} name its name
 * @returns {void}
 */
const twiceTold = (run, name) => {
	told(run, name);
	told(run, name);
};

/**
 * @param {i32} depth how deep
 * @returns {void}
 */
const deep = (depth) => {
	/**
	 * @param {i32} value a number
	 * @returns {i32} a number
	 */
	const own = (value) => value + depth;
	told(own, `deep ${depth}`);
	if (depth > 0) deep(depth - 1);
	told(own, `deep ${depth}`);
	twiceTold(() => depth, `passed ${depth}`);
};

class Keeper {
	/**
	 * @param {i32} by a number
	 */
	constructor(by) {
		/** @type {Change} */
		this.change = () => by;
		/** @type {Change} */
		this.plain = () => 7;
	}

	/**
	 * @returns {void}
	 */
	tell() {
		told(this.change, "kept");
		told(this.plain, "plain");
	}
}

/**
 * @returns {void}
 */
const keep = () => {
	const keeper = new Keeper(3);
	keeper.tell();
	keeper.tell();
	new Keeper(4).tell();
};

module.exports = { both, deep, keep, rounds, twiceTold };
