"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */

const { grow, total } = require("./sizes");

/** What a text takes. */
class Size {
	/**
	 * @param {i32} value how much
	 */
	constructor(value) {
		/** @type {i32} */
		this.value = value;
	}
}

/**
 * @param {Borrowed<Size>} size a size
 * @returns {i32} how much it is
 */
const valueOf = (size) => size.value;

/**
 * Nothing calls it, so only what runs of `sizes.js` is left of that.
 * @returns {void}
 */
const print = () => {
	grow();
	total();
};

/**
 * @param {string} text a text
 * @returns {i32} what it takes
 */
const measured = (text) => {
	const size = new Size(text.length);
	return valueOf(size);
};

module.exports = { measured, print };
