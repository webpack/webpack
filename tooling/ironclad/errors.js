/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// The error classes a program throws, linked into every file that names one,
// as Rust's prelude is: each keeps its name and message, as JavaScript's do.

class Error {
	/**
	 * @param {string} message what went wrong
	 */
	constructor(message) {
		/** @type {string} */
		this.name = "Error";
		/** @type {string} */
		this.message = message;
	}
}

class SyntaxError extends Error {
	/**
	 * @param {string} message what went wrong
	 */
	constructor(message) {
		super(message);
		this.name = "SyntaxError";
	}
}

class TypeError extends Error {
	/**
	 * @param {string} message what went wrong
	 */
	constructor(message) {
		super(message);
		this.name = "TypeError";
	}
}

class RangeError extends Error {
	/**
	 * @param {string} message what went wrong
	 */
	constructor(message) {
		super(message);
		this.name = "RangeError";
	}
}

module.exports = { Error, RangeError, SyntaxError, TypeError };
