"use strict";

// `ReferenceCounted<T>` of a `@typedef`'s record is Rust's `Rc<T>` of a struct:
// passed, stored or bound, it is one holder more, and the last frees it.

// call: adopted(4)
// call: shared(3)
// call: replaced(2)
// call: chained(5)
// call: thrown(4)
// call: withCells(3)
// call: asForms(2)
// call: inValues(6)

/** @import { Borrowed, i32, Mutable, Move, RefCell, ReferenceCounted, WeakReference } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ list: i32[], name: string }} Hooks */
/** @typedef {{ id: i32, next: ReferenceCounted<Link> | null }} Link */
/** @typedef {{ id: i32, seen: RefCell<i32[]> }} Log */
/** @typedef {{ size: i32, parts: i32[] }} Base */
/** @typedef {Partial<Base>} Part */
/** @typedef {string | number | Hooks} Value */

class Owner {
	/**
	 * @param {ReferenceCounted<Hooks>} hooks what it holds with others
	 */
	constructor(hooks) {
		/** @type {ReferenceCounted<Hooks>} */
		this.hooks = hooks;
		/** @type {WeakReference<Hooks> | null} */
		this.last = null;
	}
}

/**
 * @param {i32} count how many
 * @returns {Hooks} new hooks
 */
const make = (count) => {
	/** @type {Mutable<i32[]>} */
	const list = [];
	for (let i = 0; i < count; i++) list.push(i);
	return { list, name: `hooks ${count}` };
};

/**
 * @param {ReferenceCounted<Hooks>} hooks one of its owners
 * @returns {i32} how many
 */
const adopt = (hooks) => hooks.list.length;

/**
 * @param {i32} count how many
 * @returns {i32} a number
 */
const adopted = (count) => {
	/** @type {ReferenceCounted<Hooks>} */
	const hooks = make(count);
	return adopt(hooks) * 10 + adopt(hooks) + hooks.list[1];
};

/**
 * @param {i32} count how many
 * @returns {string} what two owners, a list and a closure of one record read
 */
const shared = (count) => {
	/** @type {ReferenceCounted<Hooks>} */
	const hooks = { list: [count], name: `the ${count}` };
	const first = new Owner(hooks);
	/** @type {Mutable<Owner>} */
	const second = new Owner(first.hooks);
	second.last = hooks;
	const list = [hooks, first.hooks, second.hooks];
	/** @returns {i32} its first item */
	const read = () => hooks.list[0];
	const weak = second.last === null ? "" : second.last.name;
	return `${first.hooks.name} ${weak} ${String(list.length + read())}`;
};

/**
 * @param {i32} count how many
 * @returns {i32} what is read once an owner is given another, and one was written
 */
const replaced = (count) => {
	/** @type {Mutable<ReferenceCounted<Hooks>>} */
	const hooks = make(count);
	/** @type {Mutable<Owner>} */
	const owner = new Owner(hooks);
	const before = owner.hooks;
	owner.hooks = make(count + 1);
	hooks.list.push(7);
	return before.list.length * 10 + owner.hooks.list.length;
};

/**
 * @param {i32} count how many
 * @returns {i32} how many links it made
 */
const chained = (count) => {
	/** @type {ReferenceCounted<Link>} */
	let link = { id: 0, next: null };
	for (let i = 1; i < count; i++) {
		/** @type {ReferenceCounted<Link>} */
		const longer = { id: i, next: link };
		link = longer;
	}
	let sum = link.id;
	const { next } = link;
	if (next !== null) sum += next.id * 10;
	return sum;
};

/**
 * @param {ReferenceCounted<Hooks>} hooks some hooks, given back when it throws
 * @returns {i32} how many
 */
const few = (hooks) => {
	if (hooks.list.length > 2) throw new Error("too many");
	return hooks.list.length;
};

/**
 * @param {i32} count how many
 * @returns {i32} a number, some of it from what an error left
 */
const thrown = (count) => {
	let sum = 0;
	for (let i = 0; i < count; i++) {
		/** @type {ReferenceCounted<Hooks>} */
		const hooks = make(i);
		try {
			sum += few(hooks);
		} catch (_err) {
			sum += 100 + hooks.list.length;
		}
	}
	return sum;
};

/**
 * @param {i32} count how many
 * @returns {i32} what is written through each holder's cell
 */
const withCells = (count) => {
	/** @type {ReferenceCounted<Log>} */
	const log = { id: count, seen: [] };
	const other = log;
	for (let i = 0; i < count; i++) {
		log.seen.push(i);
		other.seen.push(other.seen.length);
	}
	return other.seen.length * 10 + log.seen[count];
};

/**
 * @param {ReferenceCounted<Part>} part some of it
 * @returns {i32} how many parts
 */
const partsOf = (part) => (part.parts === undefined ? 0 : part.parts.length);

/**
 * @param {i32} size a size
 * @returns {i32} what a form of the record and the record itself read
 */
const asForms = (size) => {
	/** @type {ReferenceCounted<Part>} */
	const part = { size, parts: [size] };
	const held = [part, part];
	return partsOf(part) * 10 + partsOf(held[1]);
};

/**
 * @param {Value} value a value of several types
 * @returns {i32} a number
 */
const numberOf = (value) => {
	if (typeof value === "string") return value.length;
	return typeof value === "object" ? value.list.length : 9;
};

/**
 * @param {i32} count how many
 * @returns {i32} what one record held as itself and as a value of several types reads
 */
const inValues = (count) => {
	/** @type {ReferenceCounted<Hooks>} */
	const hooks = make(count);
	/** @type {Value} */
	const value = hooks;
	const other = value;
	return numberOf(value) * 100 + numberOf(other) * 10 + hooks.list.length;
};

module.exports = {
	adopted,
	asForms,
	chained,
	inValues,
	replaced,
	shared,
	thrown,
	withCells
};
