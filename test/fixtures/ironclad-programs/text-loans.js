"use strict";

/** @import { i32, MutablyBorrowed } from "../../../tooling/ironclad/numbers" */

/**
 * @param {string} text some text
 * @returns {i32} how long it is, once new strings took any block just freed
 */
const lengthAfter = (text) => {
	const other = `${text}#${text}`;
	const another = other.slice(1);
	return another.length > 0 ? text.length : 0;
};

class Reader {
	/**
	 * @param {string} input its text
	 */
	constructor(input) {
		/** @type {string} */
		this.input = `<${input}>`;
		const first = this.input;
		this.input = `${input}${input}`;
		/** @type {string} */
		this.before = `${first}!`;
		/** @type {i32} */
		this.at = 0;
	}

	/**
	 * @param {string} input its next text
	 * @returns {void}
	 */
	reset(input) {
		this.input = `${input}/${input}`;
	}

	/**
	 * @returns {string} its text, read before a write of its own and after
	 */
	written() {
		const input = this.input;
		this.input = `${input}+`;
		return `${input} ${this.input}`;
	}

	/**
	 * @param {string} next its next text
	 * @returns {string} its text, read while a method it calls writes it
	 */
	called(next) {
		const input = this.input;
		this.reset(next);
		return `${lengthAfter(input)}:${input}`;
	}

	/**
	 * @param {string} given its text, lent
	 * @returns {string} that text, after the field it came from is written
	 */
	replaced(given) {
		this.reset("new");
		return `${lengthAfter(given)}:${given}`;
	}

	/**
	 * @returns {string} what a call lent its field gives, the field written in it
	 */
	lent() {
		return this.replaced(this.input);
	}

	/**
	 * @returns {string} its text, read while others are built and freed
	 */
	alone() {
		const input = this.input;
		const other = new Reader("other");
		return `${input}${lengthAfter(other.input)}`;
	}

	/**
	 * @returns {string} its text, appended to while an earlier read is in use
	 */
	appended() {
		const input = this.input;
		this.input += "-more-and-more-text";
		return `${input}|${this.input}`;
	}

	/**
	 * @param {i32} times how many turns
	 * @returns {string} each turn's text, read again after a write
	 */
	turns(times) {
		let all = "";
		for (let i = 0; i < times; i++) {
			const input = this.input;
			this.reset(`${i}`);
			all += `${input};`;
		}
		return all;
	}

	/**
	 * @returns {string} its text, read by a closure once the field is written
	 */
	closed() {
		const input = this.input;
		/**
		 * @returns {string} the text read before the write
		 */
		const read = () => `${lengthAfter(input)}:${input}`;
		this.reset("later");
		return read();
	}

	/**
	 * @param {() => void} run what to run
	 * @returns {string} its text, read around a function it is given
	 */
	around(run) {
		const input = this.input;
		run();
		return `${lengthAfter(input)}:${input}`;
	}
}

/**
 * @param {MutablyBorrowed<Reader>} reader a reader
 * @returns {string} its text, read while it is written
 */
const throughParameter = (reader) => {
	const input = reader.input;
	reader.reset("parameter");
	return `${lengthAfter(input)}:${input}`;
};

/**
 * @param {string} text some text
 * @returns {string} what a reader's text was, the reader freed before it is used
 */
const outlived = (text) => {
	/** @type {Mutable<string[]>} */
	const kept = [];
	for (let i = 0; i < 2; i++) {
		const reader = new Reader(text);
		const input = reader.input;
		kept.push(input);
	}
	const first = kept[1];
	const second = new Reader(`${text}${text}`);
	return `${lengthAfter(second.input)}:${first}`;
};

class Names {
	constructor() {
		/** @type {string[]} */
		this.names = [];
		/** @type {string[]} */
		this.others = [];
		/** @type {string | undefined} */
		this.last = undefined;
	}

	/**
	 * @param {i32} index which
	 * @returns {string} its name, as it is stored
	 */
	nameOf(index) {
		return this.names[index];
	}

	/**
	 * @param {boolean} last whether the last one
	 * @returns {string | undefined} a name, stored, constant or none
	 */
	either(last) {
		if (this.names.length === 0) return undefined;
		return last ? this.last : "constant";
	}

	/**
	 * @param {i32} index which
	 * @param {string} name its new name
	 * @returns {void}
	 */
	rename(index, name) {
		this.names[index] = `(${name})`;
		this.last = `[${name}]`;
	}
}

class State {
	constructor() {
		/** @type {Names | null} */
		this.current = null;
	}
}

/** @type {Mutable<State>} */
const STATE = new State();

/** @type {(index: i32) => string} */
const nameAt = (index) => /** @type {Names} */ (STATE.current).names[index];

/** @type {(index: i32) => string} */
const eitherAt = (index) =>
	index === 0 ? /** @type {Names} */ (STATE.current).names[index] : /** @type {Names} */ (STATE.current).others[index];

/**
 * @param {string} first some text
 * @param {string} second some more
 * @returns {string} both
 */
const both = (first, second) => `${first},${second}`;

/**
 * @param {string} given a stored name, lent
 * @returns {string} it, after what stores it is written
 */
const renamed = (given) => {
	/** @type {Names} */ (STATE.current).rename(0, "while-it-is-lent");
	return `${lengthAfter(given)}:${given}`;
};

/**
 * @param {string} name a name
 * @returns {string} what each way to read a stored name gives, as its array changes
 */
const items = (name) => {
	/** @type {Mutable<Names>} */
	const names = new Names();
	for (let i = 0; i < 4; i++) {
		names.names.push(`${name}${i}`);
		names.others.push(`${i}${name}`);
	}
	names.rename(3, name);
	STATE.current = names;
	let all = "";
	// Read and used at once, nothing written meanwhile.
	for (let i = 0; i < 4; i++) {
		if (nameAt(i) === `${name}1`) all += "found ";
		all += `${eitherAt(i)} ${/** @type {Names} */ (STATE.current).nameOf(i)};`;
	}
	// Kept across writes of it, of another array's and of its array.
	const first = nameAt(0);
	const direct = /** @type {Names} */ (STATE.current).names[0];
	const method = /** @type {Names} */ (STATE.current).nameOf(1);
	const last = /** @type {Names} */ (STATE.current).either(true);
	const constant = /** @type {Names} */ (STATE.current).either(false);
	/** @type {Names} */ (STATE.current).others[0] = "another";
	/** @type {Names} */ (STATE.current).rename(0, "changed");
	/** @type {Names} */ (STATE.current).rename(1, "changed-too");
	all += `${lengthAfter(first)}${first}${direct}${method}`;
	if (last !== undefined) all += last;
	if (constant !== undefined) all += constant;
	all += renamed(nameAt(0));
	all += renamed(/** @type {Names} */ (STATE.current).names[0]);
	all += both(nameAt(0), renamed("x"));
	// Moved out and cut off while read.
	const popped = nameAt(3);
	/** @type {Names} */ (STATE.current).names.pop();
	const cut = nameAt(2);
	/** @type {Names} */ (STATE.current).names.length = 1;
	const appended = nameAt(0);
	/** @type {Names} */ (STATE.current).names[0] += "-and-more";
	all += `${lengthAfter(popped)}${popped}${cut}${appended}${nameAt(0)}`;
	// Its array freed with the object holding it.
	const freed = nameAt(0);
	STATE.current = null;
	all += `${lengthAfter(freed)}${freed}`;
	return all;
};

/**
 * @param {string} text a reader's text
 * @returns {string} what each method reads
 */
function loans(text) {
	/** @type {Mutable<Reader>} */
	const reader = new Reader(text);
	/** @type {Mutable<string[]>} */
	const results = [reader.before, reader.written(), reader.called(text)];
	results.push(reader.lent());
	results.push(reader.alone());
	results.push(reader.appended());
	results.push(reader.turns(3));
	results.push(reader.closed());
	results.push(
		reader.around(() => {
			lengthAfter(text);
		})
	);
	results.push(throughParameter(reader));
	results.push(outlived(text));
	let all = "";
	for (const result of results) all += `${result}\n`;
	return all;
}

module.exports.items = items;
module.exports.loans = loans;
