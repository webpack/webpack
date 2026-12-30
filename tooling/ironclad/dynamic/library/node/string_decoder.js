/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `string_decoder`: text from bytes that come in parts.
 */

const { Buffer } = require("./buffer");
const { makeError, wrongType } = require("./errors");

/**
 * @param {string} encoding an encoding
 * @param {Uint8Array} bytes some bytes
 * @returns {number} how many at their end start what the next ones finish
 */
const unfinished = (encoding, bytes) => {
	const { length } = bytes;
	if (encoding === "utf16le") {
		const odd = length % 2;
		const high = length - odd - 1;
		return high > 0 && (bytes[high] & 0xfc) === 0xd8 ? odd + 2 : odd;
	}
	if (encoding === "base64" || encoding === "base64url") return length % 3;
	if (encoding !== "utf8") return 0;
	for (let back = 1; back <= 3 && back <= length; back++) {
		const byte = bytes[length - back];
		if (byte < 0x80) return 0;
		if (byte < 0xc0) continue;
		const needed = byte < 0xe0 ? 2 : byte < 0xf0 ? 3 : 4;
		if (needed <= back || byte > 0xf4 || byte < 0xc2) return 0;
		return runtime.readUtf8(bytes, length - back, length, false).length === 1
			? back
			: 0;
	}
	return 0;
};

/** @type {Record<string, string>} */
const NAMES = {
	"utf-8": "utf8",
	ucs2: "utf16le",
	"ucs-2": "utf16le",
	"utf-16le": "utf16le",
	binary: "latin1"
};

/**
 * @this {{ encoding: string, rest: Buffer }}
 * @param {unknown} encoding an encoding
 * @returns {void}
 */
function StringDecoder(encoding) {
	const name = `${encoding || "utf8"}`.toLowerCase();
	if (!Buffer.isEncoding(name)) {
		throw makeError(
			TypeError,
			"ERR_UNKNOWN_ENCODING",
			`Unknown encoding: ${encoding}`
		);
	}
	this.encoding = NAMES[name] || name;
	Object.defineProperty(this, "rest", {
		value: Buffer.alloc(0),
		writable: true
	});
}

/**
 * @param {unknown} part some more bytes
 * @returns {string} what is whole now
 */
StringDecoder.prototype.write = function (part) {
	if (typeof part === "string") return part;
	if (!ArrayBuffer.isView(part)) {
		throw wrongType("buf", ["Buffer", "TypedArray", "DataView"], part);
	}
	const bytes = Buffer.concat([
		this.rest,
		new Uint8Array(part.buffer, part.byteOffset, part.byteLength)
	]);
	const end = bytes.length - unfinished(this.encoding, bytes);
	this.rest = Buffer.from(bytes.subarray(end));
	return bytes.toString(this.encoding, 0, end);
};

/**
 * @param {unknown} part the last bytes
 * @returns {string} what is left
 */
StringDecoder.prototype.end = function (part) {
	const text = part === undefined ? "" : this.write(part);
	const { rest } = this;
	this.rest = Buffer.alloc(0);
	return text + rest.toString(this.encoding);
};

module.exports = { StringDecoder };
