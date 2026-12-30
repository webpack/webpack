"use strict";

// Bindings declared with no value, `let x;`, assigned on every path before a
// read, as Rust's `let x: T;` under E0381.

/** @import { f64, i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * The shape of the HTML printer's escaping loop: a `switch` picks the text.
 * @param {string} text a text
 * @returns {string} it with `&`, `<` and `"` escaped, other characters kept
 */
function escaped(text) {
	let out = "";
	for (let i = 0; i < text.length; i++) {
		let replacement;
		switch (text.charCodeAt(i)) {
			case 38:
				replacement = "&amp;";
				break;
			case 60:
				replacement = "&lt;";
				break;
			case 34: {
				if (i === 0) continue;
				replacement = "&quot;";
				break;
			}
			default:
				replacement = text.charAt(i);
		}
		out += replacement;
	}
	return out;
}

/**
 * @param {i32} value a value
 * @returns {string} what each kind of statement assigned
 */
function kinds(value) {
	let sign;
	if (value > 0) {
		sign = 1;
	} else if (value < 0) {
		sign = -1;
	} else {
		sign = 0;
	}
	/** @type {f64 | undefined} */
	let half;
	let named;
	try {
		named = value > 5 ? "big" : "small";
	} finally {
		named = `${value}`;
	}
	let flag;
	while (true) {
		if (value === 3) {
			flag = true;
			break;
		}
		flag = false;
		break;
	}
	let counted;
	counted = 0;
	for (let i = 0; i < value; i++) counted += i;
	switch (value) {
		case 4:
			counted += 1;
	}
	/**
	 * @returns {i32} one
	 */
	function one() {
		return 1;
	}
	counted += one();
	let caught;
	try {
		if (value === 7) throw new Error("seven");
		caught = "none";
	} catch {
		caught = "thrown";
	}
	const early = half === undefined ? "unset" : "set";
	if (value % 2 === 0) half = value / 2;
	const shown = half === undefined ? "odd" : String(half);
	return `${sign}/${shown}/${named}/${flag}/${counted}/${caught}/${early}`;
}

/**
 * The shape of the parser's end-tag match: a name found on one path, or none.
 * @param {string} top the open element's name
 * @param {string} tag the end tag's name
 * @returns {string} the name matched, or what was read
 */
function matched(top, tag) {
	let name;
	if (top !== "") {
		if (top === tag) name = top;
	}
	if (name === undefined) name = `<${tag}>`;
	return name;
}

module.exports = { escaped, kinds, matched };
