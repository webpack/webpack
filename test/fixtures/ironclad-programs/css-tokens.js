"use strict";

// The CSS tokenizer compiled whole: a stylesheet read token by token inside
// WebAssembly, each token's type and range written out.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const {
	TT_EOF,
	createToken,
	readToken
} = require("../../../lib/css/syntax-tokenizer");

/**
 * @param {string} input CSS source
 * @returns {string} each token: its type, start and end
 */
function tokens(input) {
	/** @type {Mutable<import("../../../lib/css/syntax-tokenizer").MutableToken>} */
	const token = createToken();
	let out = "";
	let pos = 0;
	while (pos < input.length) {
		const read = readToken(input, pos, token);
		if (read === undefined || read.type === TT_EOF) break;
		out += `${read.type}:${read.start}-${read.end} `;
		pos = read.end;
	}
	return out;
}

module.exports = { tokens };
