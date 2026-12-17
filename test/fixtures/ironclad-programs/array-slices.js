"use strict";

// A scratch array copied out by `slice`, as the parser makes each list, and a
// name that is a string or a node's id, told apart by `typeof` on both sides,
// and a `?:` whose other side never returns.

/**
 * @param {number} count how many items to write
 * @param {number} start where the copy starts
 * @param {number} end where it ends
 * @returns {string} the copy's items, written out
 */
const sliced = (count, start, end) => {
	/** @type {Mutable<(number | null)[]>} */
	const scratch = [null];
	for (let i = 0; i < count; i++) scratch[i] = i * 1.5;
	const copy = scratch.slice(start, end);
	const whole = scratch.slice();
	let text = `${copy.length}/${whole.length}:`;
	for (let i = 0; i < copy.length; i++) text += ` ${copy[i]}`;
	return text;
};

/**
 * @param {string | number} name a name, or the id of the node naming it
 * @returns {string} the name
 */
const nameOf = (name) =>
	typeof name === "string" ? name : `#${Math.floor(name) + 1}`;

/**
 * @param {string | number} name a name, or the id of the node naming it
 * @returns {number} its length, or the id
 */
const sizeOf = (name) => {
	let size = 0;
	if (typeof name !== "number") {
		size = name.length;
	} else {
		size = name * 2;
	}
	return size;
};

/**
 * @param {number} id an id, or `0` for a name
 * @returns {string} both read back
 */
const named = (id) => {
	/** @type {string | number} */
	let name = "abc";
	if (id !== 0) name = id;
	return `${nameOf(name)} ${sizeOf(name)}`;
};

/**
 * @param {number} at where the unexpected token is
 * @returns {never} nothing: it throws
 */
const unexpected = (at) => {
	throw new Error(`Unexpected token at ${at}`);
};

/**
 * @param {number} count how many items to write
 * @returns {number} the last item, as `c ? x : this.unexpected()` reads one
 */
const last = (count) => {
	/** @type {Mutable<number[]>} */
	const items = [];
	for (let i = 0; i < count; i++) items.push(i * 3);
	return items.length > 0 ? items[items.length - 1] : unexpected(count);
};

module.exports = { last, named, sliced };
