"use strict";

// Rust's `match` must cover every value (E0004). A `switch` over a union of
// string literals its JSDoc declares, with no `default`, must have a case for
// each member, whether it runs or not.

/** @typedef {"module" | "chunk" | "asset"} Kind */

/**
 * @param {Kind} kind what was emitted
 * @returns {number} its weight
 */
const weigh = (kind) => {
	switch (kind) {
		case "module":
			return 1;
		case "chunk":
			return 2;
	}
	return 0;
};

/**
 * @param {"read" | "write"} mode how a file is opened
 * @returns {string} its flag
 */
const flag = (mode) => {
	switch (mode) {
		case "read":
			return "r";
		case "write":
			return "w";
	}
	return "";
};

/**
 * @param {Kind} kind what was emitted
 * @returns {boolean} whether it is code
 */
const isCode = (kind) => {
	switch (kind) {
		case "asset":
			return false;
		default:
			return true;
	}
};

module.exports.run = () => {
	weigh("module");
	flag("read");
	isCode("chunk");
};
