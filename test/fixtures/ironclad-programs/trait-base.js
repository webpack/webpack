"use strict";

// A base class whose hook only a subclass in another file writes through: the
// program as a whole makes `hook`, and `run` calling it, `&mut self`.

class Counter {
	constructor() {
		this.count = 0;
	}

	/**
	 * @returns {void}
	 */
	hook() {}

	/**
	 * @param {i32} times how often to call the hook
	 * @returns {i32} the count after
	 */
	run(times) {
		for (let i = 0; i < times; i++) this.hook();
		return this.count;
	}
}

module.exports = { Counter };
