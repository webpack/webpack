"use strict";

// The class others extend: Rust's trait, its methods' signatures the contract.

class Source {
	/**
	 * @returns {string} its text
	 */
	text() {
		return "";
	}

	/**
	 * @borrow options
	 * @param {{ minify: boolean }} options how to print it
	 * @returns {string} what it prints
	 */
	print(options) {
		return options.minify ? "" : " ";
	}
}

module.exports = Source;
