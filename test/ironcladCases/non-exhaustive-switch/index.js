"use strict";

// Rust's `match` must cover every value (E0004). A `switch` over a union of
// string literals its JSDoc declares, with no `default`, must have a case for
// each member, whether it runs or not.

/** @import { Job, Operation } from "./types" */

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

/**
 * @param {Operation} operation a union imported from another file
 * @returns {number} its cost
 */
const cost = (operation) => {
	switch (operation) {
		case "stat":
			return 1;
		case "read":
			return 2;
	}
	return 0;
};

/**
 * @param {Job["operation"]} operation a property of an imported type
 * @returns {boolean} whether it reads the file
 */
const reads = (operation) => {
	switch (operation) {
		case "read":
			return true;
		case "watch":
			return false;
	}
	return false;
};

module.exports.run = () => {
	weigh("module");
	flag("read");
	isCode("chunk");
	cost("stat");
	reads("read");
};
