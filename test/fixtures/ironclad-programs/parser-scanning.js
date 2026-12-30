"use strict";

// How the JavaScript parser scans: labeled loops, `a, b` in a loop's update,
// a regular expression another file declares, an instance found in an array
// by its address, a call's new array read in place and a popped item let go.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { lineBreak } = require("./parser-pools-words");

class Context {
	/**
	 * @param {string} token what opens it
	 */
	constructor(token) {
		this.token = token;
	}
}

/**
 * @param {string} text a text
 * @returns {i32} how many lines it has, its blank ones skipped
 */
const lines = (text) => {
	let count = 0;
	let start = 0;
	outer: for (let i = 0, j = 0; i <= text.length; i++, j++) {
		if (i < text.length && !lineBreak.test(text.charAt(i))) continue;
		for (let k = start; k < i; k++) {
			if (text.charCodeAt(k) !== 32) {
				count++;
				start = i + 1;
				continue outer;
			}
		}
		start = i + 1;
		if (j > 1000) break outer;
	}
	return count;
};

/**
 * @param {i32} size how many items
 * @returns {i32[]} that many zeros
 */
const zeros = (size) => {
	/** @type {Mutable<i32[]>} */
	const items = [];
	for (let i = 0; i < size; i++) items.push(0);
	return items;
};

/**
 * @param {string} tokens the tokens a stack opens, one character each
 * @param {i32} popped how many to close
 * @returns {string} which context was found where, then the stack's tokens
 */
const contexts = (tokens, popped) => {
	/** @type {Mutable<Context[]>} */
	const stack = [];
	for (let i = 0; i < tokens.length; i++) {
		stack.push(new Context(tokens.charAt(i)));
	}
	const first = stack[0];
	let out = `${stack.indexOf(first)} ${zeros(popped).length} `;
	for (let i = 0; i < popped && stack.length > 1; i++) stack.pop();
	for (const context of stack) out += context.token;
	return out;
};

module.exports = { contexts, lines };
