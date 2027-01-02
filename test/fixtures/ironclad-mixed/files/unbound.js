/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {(value: i32) => i32} Change */

class Holder {
	/**
	 * @param {Change} change what it keeps
	 */
	constructor(change) {
		/** @type {Change} */
		this.change = change;
	}

	/**
	 * @param {i32} value a number
	 * @returns {i32} what the function makes of it, called by a name
	 */
	apply(value) {
		const { change } = this;
		return change(value);
	}
}

module.exports = { Holder };
