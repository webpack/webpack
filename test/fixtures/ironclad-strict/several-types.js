"use strict";

// A value of several types, `string | number | Mark`, in two places at once: its
// string or record is held by each, and freed once neither has it.

/** @import { i32, Mutable, MutablyBorrowed } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ id: i32, name: string }} Mark */
/** @typedef {string | number | Mark | null} Value */
/** @typedef {{ value: Value, count: i32 }} Kept */

class Slots {
	constructor() {
		/** @type {Value} */
		this.first = null;
		/** @type {Value} */
		this.second = null;
		/** @type {string | Mark} */
		this.written = "";
	}

	/**
	 * @returns {Value} what the first slot holds
	 */
	get() {
		return this.first;
	}

	/**
	 * @returns {i32} a number told by both slots
	 */
	sum() {
		return numberOf(this.first) * 100 + numberOf(this.second);
	}
}

class Item {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		/** @type {i32} */
		this.id = id;
	}
}

class Holder {
	constructor() {
		/** @type {string | number | Item} */
		this.item = 1;
		/** @type {string | number | Item} */
		this.last = 2;
	}
}

/**
 * @param {Value} value a value
 * @returns {i32} a mark's id, a string's length, or how it is told from both
 */
const numberOf = (value) => {
	if (typeof value === "string") return value.length;
	if (typeof value === "number") return 90;
	return typeof value === "object" && value !== null ? value.id : 0;
};

/**
 * @param {i32} id its id
 * @returns {Value} a new mark, a new string, or nothing
 */
const make = (id) => {
	if (id === 0) return null;
	if (id > 9) return `made ${String(id)}`;
	return { id, name: `mark ${String(id)}` };
};

/**
 * @returns {i32} a number
 */
const copied = () => {
	/** @type {Mutable<Slots>} */
	const slots = new Slots();
	slots.first = { id: 3, name: "three" };
	slots.second = slots.first;
	slots.first = 1;
	return slots.sum();
};

/**
 * @returns {i32} a number
 */
const putBack = () => {
	/** @type {Mutable<Slots>} */
	const slots = new Slots();
	slots.first = make(4);
	const held = slots.first;
	slots.first = null;
	slots.second = held;
	slots.first = held;
	return slots.sum();
};

/**
 * @returns {i32} a number
 */
const textKept = () => {
	/** @type {Mutable<Slots>} */
	const slots = new Slots();
	slots.first = make(1234);
	const held = slots.first;
	slots.first = make(5);
	slots.second = held;
	return slots.sum();
};

/**
 * @returns {i32} a number
 */
const returned = () => {
	/** @type {Mutable<Slots>} */
	const slots = new Slots();
	slots.first = make(6);
	const held = slots.get();
	slots.first = null;
	slots.get();
	return numberOf(held) + numberOf(make(77));
};

/**
 * @returns {i32} a number
 */
const fromLocal = () => {
	/** @type {Mark} */
	const mark = { id: 7, name: "seven" };
	/** @type {Mutable<Slots>} */
	const slots = new Slots();
	slots.first = mark;
	slots.second = mark;
	return slots.sum() + mark.id;
};

/**
 * @returns {i32} a number
 */
const inTables = () => {
	/** @type {Mutable<Map<string, Value>>} */
	const byName = new Map();
	/** @type {Mutable<Value[]>} */
	const list = [];
	byName.set("a", make(2));
	byName.set("a", make(8));
	const found = byName.get("a");
	if (found !== undefined) list.push(found);
	list.push(make(100));
	byName.delete("a");
	let sum = 0;
	for (const value of list) sum = sum * 10 + numberOf(value);
	const last = list.pop();
	return sum * 10 + (last === undefined ? 0 : numberOf(last));
};

/**
 * @returns {i32} a number
 */
const spreadOut = () => {
	/** @type {Mutable<Kept>} */
	const kept = { value: make(9), count: 1 };
	const copy = { ...kept, count: 2 };
	kept.value = null;
	return numberOf(copy.value) * 10 + copy.count;
};

/**
 * @param {Value} start the first
 * @returns {i32} a number
 */
const givenAgain = (start) => {
	let value = start;
	let sum = 0;
	for (let i = 0; i < 4; i++) {
		if (i === 1) continue;
		sum = sum * 10 + numberOf(value);
		value = make(i * 4);
	}
	return sum;
};

/**
 * @returns {i32} a number
 */
const begun = () => {
	return givenAgain(make(3)) + givenAgain(null);
};

/**
 * @returns {i32} a number
 */
const same = () => {
	/** @type {Mutable<Slots>} */
	const slots = new Slots();
	slots.first = make(3);
	slots.second = slots.first;
	let found = slots.first === slots.second ? 1 : 0;
	slots.second = make(3);
	if (slots.first === slots.second) found += 10;
	slots.first = make(1234);
	slots.second = make(1234);
	if (slots.first === slots.second) found += 100;
	return found;
};

/**
 * @returns {i32} a number
 */
const inPlace = () => {
	/** @type {Mutable<Slots>} */
	const slots = new Slots();
	const before = slots.written;
	slots.written = { id: 5, name: "five" };
	const { written } = slots;
	slots.written = "later";
	return (
		(before === "" ? 10 : 0) + (typeof written === "object" ? written.id : 0)
	);
};

/**
 * @returns {i32} a number
 */
const ofClass = () => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	holder.item = new Item(4);
	holder.last = holder.item;
	holder.item = 3;
	const { last } = holder;
	return typeof last === "object" ? last.id : 0;
};

/**
 * @returns {i32} a number, some of it from what an error left
 */
const thrown = () => {
	let sum = 0;
	for (let i = 1; i < 4; i++) {
		try {
			const value = make(i);
			if (i === 2) throw new Error("no");
			sum += numberOf(value);
		} catch (_err) {
			sum += 100;
		}
	}
	return sum;
};

module.exports = {
	begun,
	copied,
	fromLocal,
	inPlace,
	inTables,
	ofClass,
	putBack,
	returned,
	same,
	spreadOut,
	textKept,
	thrown
};

// call: begun()
// call: copied()
// call: fromLocal()
// call: inPlace()
// call: inTables()
// call: ofClass()
// call: putBack()
// call: returned()
// call: same()
// call: spreadOut()
// call: textKept()
// call: thrown()
