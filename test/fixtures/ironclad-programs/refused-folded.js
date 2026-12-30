"use strict";

// Tables built from other tables that folding when the program compiles cannot give.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const NAMES = ["a", "b"];

const MIXED = new Map(NAMES.map((name, i) => [name, i === 0 ? "first" : 1]));

const NESTED = new Map(NAMES.map((name) => [name, [name]]));

const THROWN = new Set(
	NAMES.map((name) => {
		throw new Error(`no ${name}`);
	})
);

const EMPTY = new Set(NAMES.slice(2));

const KEYS = new Set(NAMES.map((name, i) => (i === 0 ? name : i)));

/**
 * @returns {i32} what each table holds
 */
function read() {
	return MIXED.size + NESTED.size + THROWN.size + EMPTY.size + KEYS.size;
}

module.exports = { read };
