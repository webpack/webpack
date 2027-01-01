/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { i32 } from "./ironclad.d.ts" */

// The error classes a program throws, and the global functions JavaScript
// gives that throw them, linked into every file that names one, as Rust's
// prelude is: each error keeps its name and message, as JavaScript's do.

/**
 * What `throw` gives a `catch`, Rust's `Rc<T>`: a module's constant error is
 * thrown again and again, and the one caught is still that constant.
 * @typedef {ReferenceCounted<Error>} Thrown
 */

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

class URIError extends Error {
	/**
	 * @param {string} message what went wrong
	 */
	constructor(message) {
		super(message);
		this.name = "URIError";
	}
}

/**
 * @param {string} text a string
 * @param {i32} at where `%` is
 * @returns {i32} the byte its two hex digits spell, `-1` when they are no hex digits
 */
function percentByte(text, at) {
	if (at + 2 >= text.length) return -1;
	let byte = 0;
	for (let i = at + 1; i <= at + 2; i++) {
		const c = text.charCodeAt(i);
		const digit =
			c >= 48 && c <= 57
				? c - 48
				: c >= 65 && c <= 70
					? c - 55
					: c >= 97 && c <= 102
						? c - 87
						: -1;
		if (digit === -1) return -1;
		byte = byte * 16 + digit;
	}
	return byte;
}

/**
 * JavaScript's `decodeURIComponent`: each `%XX` run of UTF-8 bytes read as the
 * character it encodes; a malformed one throws a `URIError`.
 * @param {string} text an encoded URI component
 * @returns {string} it decoded
 */
function decodeURIComponent(text) {
	if (!text.includes("%")) return text;
	let out = "";
	let last = 0;
	let i = text.indexOf("%");
	while (i !== -1) {
		const first = percentByte(text, i);
		if (first === -1) throw new URIError("URI malformed");
		// The bytes of one character: one, or a lead byte and its continuations.
		const count =
			first < 0x80
				? 1
				: (first & 0xe0) === 0xc0
					? 2
					: (first & 0xf0) === 0xe0
						? 3
						: (first & 0xf8) === 0xf0
							? 4
							: 0;
		if (count === 0) throw new URIError("URI malformed");
		let point = count === 1 ? first : first & (0xff >> (count + 1));
		for (let k = 1; k < count; k++) {
			const at = i + k * 3;
			const next =
				at < text.length && text.charCodeAt(at) === 37
					? percentByte(text, at)
					: -1;
			if (next === -1 || (next & 0xc0) !== 0x80) {
				throw new URIError("URI malformed");
			}
			point = (point << 6) | (next & 0x3f);
		}
		// Overlong forms, surrogates and what is past Unicode are malformed.
		const least = count === 2 ? 0x80 : count === 3 ? 0x800 : 0x10000;
		if (
			(count > 1 && point < least) ||
			(point >= 0xd800 && point <= 0xdfff) ||
			point > 0x10ffff
		) {
			throw new URIError("URI malformed");
		}
		out += text.slice(last, i) + String.fromCodePoint(point);
		last = i + count * 3;
		i = text.indexOf("%", last);
	}
	return out + text.slice(last);
}

module.exports = {
	Error,
	RangeError,
	SyntaxError,
	TypeError,
	URIError,
	decodeURIComponent
};
