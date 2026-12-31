"use strict";

// A `return` in a `try` runs each `finally` around it once its value is known:
// outside the `try`, whose names it does not see and whose errors it leaves.

// call: outerName()
// call: throwsInFinally()
// call: valueLetGo(3)
// call: textLetGo(3)

/** @import { i32, Mutable, MutablyBorrowed } from "../../../tooling/ironclad/ironclad" */

class Total {
	constructor() {
		/** @type {i32} */
		this.count = 0;
	}
}

/**
 * @param {MutablyBorrowed<Total>} total where the outer `step` is added
 * @returns {i32} the inner one
 */
const add = (total) => {
	const step = 5;
	try {
		const step = 7;
		return step;
	} finally {
		total.count += step;
	}
};

/**
 * @returns {i32} a number
 */
const outerName = () => {
	/** @type {Mutable<Total>} */
	const total = new Total();
	return add(total) * 10 + total.count;
};

/**
 * @param {i32} count a number
 * @returns {i32} it, where it is not positive
 */
const refuse = (count) => {
	if (count > 0) throw new Error("positive");
	return count;
};

/**
 * @returns {i32} how often the `finally` ran, its own error not caught by its `try`
 */
const throwsInFinally = () => {
	let ran = 0;
	try {
		try {
			const list = [1, 2, 3];
			if (list.length > 2) return list.length;
		} finally {
			ran++;
			refuse(ran);
		}
	} catch (_err) {
		return ran * 10;
	}
	return 0;
};

/**
 * @param {i32} count how many, thrown on
 * @returns {i32[]} new items, let go where the `finally` throws
 */
const items = (count) => {
	try {
		return [count, count];
	} finally {
		refuse(count);
	}
};

/**
 * @param {i32} count how many
 * @returns {i32} a number
 */
const valueLetGo = (count) => {
	let sum = items(0).length;
	for (let i = 0; i < count; i++) {
		try {
			sum += items(i).length;
		} catch (_err) {
			sum += 100;
		}
	}
	return sum;
};

/**
 * @param {i32} count a number, thrown on
 * @returns {string} new text, let go where the `finally` throws
 */
const textOf = (count) => {
	try {
		return `text ${count}`;
	} finally {
		refuse(count);
	}
};

/**
 * @param {i32} count how many
 * @returns {string} the text kept
 */
const textLetGo = (count) => {
	let text = "";
	for (let i = 0; i < count; i++) {
		try {
			text += textOf(i);
		} catch (_err) {
			text += "!";
		}
	}
	return text;
};

module.exports = { outerName, textLetGo, throwsInFinally, valueLetGo };
