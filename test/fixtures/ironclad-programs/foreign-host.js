"use strict";

// The type of a table is of a file this one does not require: an object for a host.

/** @import { i32, usize } from "../../../tooling/ironclad/ironclad" */
/** @import { Hooks } from "./foreign-host-types" */

/** @type {{ count: i32 }} */
const totals = { count: 2 };

/** @type {Hooks} */
const hooks = {
	get count() {
		return totals.count;
	},
	append: (text) => {
		totals.count += text.length;
	},
	scale: (by) => by * 2
};

/**
 * @param {usize} by how much
 * @returns {i32} it, twice
 */
const twice = (by) => by * 2;

module.exports = { twice };
