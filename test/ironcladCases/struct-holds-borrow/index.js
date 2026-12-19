"use strict";

// Rust's `struct Parser<'a> { hooks: &'a Hooks }`: a lifetime on the
// constructor's `Borrowed<T, "a">` lets the instance keep the borrow, and the caller's
// value is then borrowed until the instance's last use (E0502 meanwhile).
class Parser {
	/**
	 * @param {Borrowed<{ list: number[] }, "a">} hooks kept for as long as the parser is used
	 */
	constructor(hooks) {
		this.hooks = hooks;
	}

	/**
	 * @returns {number} how many hooks it sees
	 */
	count() {
		return this.hooks.list.length;
	}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ list: number[]; }>} */
		const hooks = { list: [i] };
		const parser = new Parser(hooks);
		hooks.list.push(i);
		parser.count();
		const later = new Parser(hooks);
		later.count();
		hooks.list.push(i);
	}
};
