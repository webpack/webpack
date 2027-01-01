"use strict";

// `{ ...table, k: v }` is a new dictionary with another's entries, later ones winning.

// call: merged()
// call: optional()
// call: chosen()
// call: fresh()
// call: values()
// call: atLoad()

/** @import { Borrowed, Mutable } from "../../../tooling/ironclad/ironclad" */

/** @typedef {Record<string, string>} Attributes */

/**
 * @param {Borrowed<Attributes>} table a dictionary
 * @returns {string} its entries, in order
 */
const show = (table) => {
	let text = "";
	for (const key of Object.keys(table)) text += `${key}=${table[key]};`;
	return text;
};

/**
 * @returns {string} three dictionaries, each its own
 */
const merged = () => {
	/** @type {Mutable<Attributes>} */
	const first = { a: `1${String(1)}`, b: "2" };
	/** @type {Mutable<Attributes>} */
	const second = { b: "before", ...first, c: "3", a: "4", ...first };
	second["a"] = "changed";
	const third = { ...second };
	first["b"] = "other";
	return `${show(first)}|${show(second)}|${show(third)}`;
};

/**
 * @param {Borrowed<Attributes> | undefined} table one that may be absent
 * @returns {string} its entries and one more
 */
const withMore = (table) => {
	/** @type {Attributes} */
	const all = { ...table, more: "9" };
	return show(all);
};

/**
 * @returns {string} with and without one
 */
const optional = () => withMore({ a: "1" }) + withMore(undefined);

class Tag {
	/**
	 * @param {Borrowed<Attributes> | undefined} attributes what it is given
	 */
	constructor(attributes) {
		/** @type {Attributes} */
		this.attributes = attributes ? { ...attributes } : {};
	}
}

/**
 * @returns {number} how many each has
 */
const chosen = () => {
	const some = new Tag({ a: "1", b: "2" });
	const none = new Tag(undefined);
	return (
		Object.keys(some.attributes).length * 10 +
		Object.keys(none.attributes).length
	);
};

/**
 * @param {string} text a text
 * @returns {Attributes} a new dictionary
 */
const make = (text) => ({ a: `${text}!`, b: text });

/**
 * @returns {string} what a new one spread gives, which is let go
 */
const fresh = () => {
	let text = "";
	for (let i = 0; i < 3; i++) {
		const copy = { ...make(`v${i}`) };
		text += copy["a"];
	}
	return text;
};

/**
 * @param {number} value a number
 * @returns {number} the next
 */
const next = (value) => value + 1;

/**
 * @returns {number} numbers, functions and values of several types
 */
const values = () => {
	/** @type {Record<string, number>} */
	const numbers = { a: 1, b: 2 };
	const more = { ...numbers, c: 3 };
	/** @type {Record<string, (value: number) => number>} */
	const functions = { next };
	const same = { ...functions };
	const called = same["next"];
	/** @type {Record<string, string | number>} */
	const mixed = { a: `x${String(3)}`, b: 2 };
	const both = { ...mixed, c: "q" };
	return (
		(more["a"] || 0) +
		(more["c"] || 0) +
		(called ? called(10) : 0) +
		Object.keys(both).length * 100
	);
};

/** @type {Attributes} */
const BASE = { a: "1", b: "2" };
/** @type {Attributes} */
const EXTENDED = { ...BASE, c: "3", a: "4" };

/**
 * @returns {string} two dictionaries of the module, one made of the other
 */
const atLoad = () => `${show(BASE)}|${show(EXTENDED)}`;

module.exports = { atLoad, chosen, fresh, merged, optional, values };
