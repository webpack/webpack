"use strict";

// An override keeps the signature of the method it overrides, as an impl
// keeps its trait's (E0053): `&mut self` where the base takes `&self`, or a
// parameter taken by value where the base borrows it, is another signature.

const Source = require("./base");

class RawSource extends Source {
	/**
	 * @param {string} value its text
	 */
	constructor(value) {
		super();
		this.value = value;
	}

	/**
	 * @returns {string} its text
	 */
	text() {
		this.value += "";
		return this.value;
	}

	/**
	 * @param {{ minify: boolean }} options how to print it, taken by value
	 * @returns {string} what it prints
	 */
	print(options) {
		return options.minify ? this.value : ` ${this.value}`;
	}
}

module.exports.run = () => {
	/** @type {Mutable<RawSource>} */
	const source = new RawSource("a");
	source.text();
	source.print({ minify: true });
};
