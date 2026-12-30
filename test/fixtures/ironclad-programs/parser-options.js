"use strict";

// How the JavaScript parser fills in its options: two named forms of one
// record family, each field typed as it writes it, a loop copying the
// fields a caller gave, `CompiledAs<void, undefined>`, a callback a constructor
// keeps, and `super` calls.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {3 | 5 | "latest"} Edition */

/**
 * @typedef {object} Settled
 * @property {number} edition the edition, as a number
 * @property {boolean} strict whether the code is strict
 * @property {string | null} name the source's name
 */

/** @typedef {Omit<Settled, "edition"> & { edition: Edition | number | null }} Draft */

/** @type {Draft} */
const DEFAULTS = { edition: null, strict: false, name: null };

/**
 * Warns that no edition was given; compiled code has no console.
 * @returns {CompiledAs<void, undefined>}
 */
const warn = () => {
	if (typeof console === "object") {
		// eslint-disable-next-line no-console
		console.log("no edition");
	}
};

/**
 * @param {Partial<Draft> | null} given what a caller gave
 * @returns {Settled} every option, filled in
 */
const settle = (given) => {
	/** @type {Mutable<Draft>} */
	const options = /** @type {Draft} */ ({ ...DEFAULTS });
	if (given) {
		for (const key of Object.keys(DEFAULTS)) {
			if (Object.prototype.hasOwnProperty.call(given, key)) {
				/** @type {Record<string, Draft[keyof Draft] | undefined>} */ (options)[
					key
				] = given[/** @type {keyof Draft} */ (key)];
			}
		}
	}
	if (options.edition === "latest") {
		options.edition = 99;
	} else if (options.edition === null || options.edition === undefined) {
		warn();
		options.edition = 5;
	}
	return /** @type {Settled} */ (options);
};

/**
 * @param {i32} edition the edition, `0` for none and `1` for the latest
 * @param {boolean} strict whether the code is strict
 * @param {string} name the source's name, `""` for none
 * @returns {string} the options filled in
 */
const settled = (edition, strict, name) => {
	/** @type {Mutable<Partial<Draft>>} */
	const given = { strict };
	if (edition === 1) given.edition = "latest";
	else if (edition > 1) given.edition = edition;
	if (name !== "") given.name = name;
	const options = settle(edition === 0 && !strict ? null : given);
	const named = options.name ? options.name : "-";
	return `${options.edition} ${options.strict} ${named}`;
};

class Step {
	/**
	 * @param {string} name what it is called
	 * @param {((counter: Counter) => void)=} after what runs after it
	 */
	constructor(name, after) {
		this.name = name;
		this.after = after;
	}
}

class Counter {
	constructor() {
		/** @type {i32} */
		this.count = 0;
	}

	/**
	 * @param {Borrowed<Step>} step the step taken
	 * @returns {void}
	 */
	take(step) {
		this.count += step.name.length;
		if (step.after) step.after(this);
	}
}

class DoubleCounter extends Counter {
	/**
	 * @param {Borrowed<Step>} step the step taken
	 * @returns {void}
	 */
	take(step) {
		super.take(step);
		this.count *= 2;
	}
}

const STEPS = {
	plain: new Step("ab"),
	twice: new Step("abc", (counter) => {
		counter.count += 1;
	})
};

/**
 * @param {i32} times how many steps to take
 * @returns {i32} the count after them
 */
const counted = (times) => {
	/** @type {Mutable<DoubleCounter>} */
	const counter = new DoubleCounter();
	for (let i = 0; i < times; i++) {
		if (i % 2 === 0) counter.take(STEPS.plain);
		else counter.take(STEPS.twice);
	}
	return counter.count;
};

module.exports = { counted, settled };
