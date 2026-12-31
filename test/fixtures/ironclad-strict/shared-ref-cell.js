"use strict";

// Rust's `Rc<RefCell<T>>`: owners of one log write to it, each through `&self`.

// call: run(1)
// call: run(4)

/** @implements {Shared} */
class Log {
	constructor() {
		/** @type {RefCell<string[]>} */
		this.lines = [];
	}
}

class Writer {
	/**
	 * @param {Log} log one more owner
	 */
	constructor(log) {
		this.log = log;
	}

	/**
	 * @param {string} text a line
	 * @returns {void}
	 */
	write(text) {
		this.log.lines.push(text);
	}

	/**
	 * @returns {void}
	 */
	clear() {
		this.log.lines = [];
	}
}

/**
 * @param {number} count how many lines each writes
 * @returns {number} how many there were, then after clearing
 */
const run = (count) => {
	const log = new Log();
	const css = new Writer(log);
	const html = new Writer(log);
	for (let i = 0; i < count; i++) {
		css.write(`css ${i}`);
		html.write(`html ${i}`);
	}
	const before = log.lines.length;
	css.clear();
	html.write("last");
	return before * 10 + log.lines.length;
};

module.exports = { run };
