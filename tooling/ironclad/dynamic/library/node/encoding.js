/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore csunicode

/**
 * `TextEncoder` and `TextDecoder`, of UTF-8, UTF-16 and Latin-1.
 */

const { makeError, wrongType } = require("./errors");

/**
 * @param {unknown} source a buffer or a view of one
 * @returns {Uint8Array} its bytes
 */
const bytesOf = (source) => {
	if (source === undefined) return new Uint8Array(0);
	if (ArrayBuffer.isView(source)) {
		return new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
	}
	if (
		source instanceof ArrayBuffer ||
		(typeof SharedArrayBuffer === "function" &&
			source instanceof SharedArrayBuffer)
	) {
		return new Uint8Array(source);
	}
	throw wrongType(
		"list",
		["SharedArrayBuffer", "ArrayBuffer", "ArrayBufferView"],
		source
	);
};

class TextEncoder {
	get encoding() {
		return "utf-8";
	}

	encode(input = "") {
		const text = `${input}`;
		const bytes = new Uint8Array(runtime.utf8Length(text));
		runtime.writeUtf8(text, bytes, 0, bytes.length);
		return bytes;
	}

	encodeInto(source, destination) {
		const written = runtime.writeUtf8(
			source,
			destination,
			0,
			destination.length
		);
		return {
			read: runtime.readUtf8(destination, 0, written, false).length,
			written
		};
	}
}

const UTF8 = "utf-8";
const NAMES = new Map([
	...["unicode-1-1-utf-8", "utf8", "utf-8"].map((name) => [name, UTF8]),
	...[
		"utf-16",
		"utf-16le",
		"ucs-2",
		"unicode",
		"iso-10646-ucs-2",
		"csunicode"
	].map((name) => [name, "utf-16le"]),
	...[
		"latin1",
		"ascii",
		"us-ascii",
		"iso-8859-1",
		"iso8859-1",
		"l1",
		"windows-1252",
		"cp1252",
		"x-cp1252"
	].map((name) => [name, "windows-1252"])
]);
// The bytes 128 to 159 of windows-1252.
const WINDOWS_1252 =
	"\u20AC\u0081\u201A\u0192\u201E\u2026\u2020\u2021\u02C6\u2030\u0160\u2039\u0152\u008D\u017D\u008F\u0090\u2018\u2019\u201C\u201D\u2022\u2013\u2014\u02DC\u2122\u0161\u203A\u0153\u009D\u017E\u0178";

/**
 * @param {Uint8Array} bytes some bytes
 * @returns {number} how many at their end start a character of UTF-8 that is not whole
 */
const unfinished = (bytes) => {
	const { length } = bytes;
	for (let back = 1; back <= 3 && back <= length; back++) {
		const byte = bytes[length - back];
		if (byte < 0x80) return 0;
		if (byte < 0xc0) continue;
		const needed = byte < 0xe0 ? 2 : byte < 0xf0 ? 3 : 4;
		if (needed <= back || byte > 0xf4 || byte < 0xc2) return 0;
		// Is what is there a start at all? If not it is replaced now.
		const start = bytes.subarray(length - back);
		return runtime.readUtf8(start, 0, back, false).length === 1 ? back : 0;
	}
	return 0;
};

class TextDecoder {
	#encoding;

	#isFatal;

	#keepsMark;

	#rest = new Uint8Array(0);

	#isStarted = false;

	constructor(label = UTF8, options = {}) {
		const encoding = NAMES.get(`${label}`.trim().toLowerCase());
		if (encoding === undefined) {
			throw makeError(
				RangeError,
				"ERR_ENCODING_NOT_SUPPORTED",
				`The "${label}" encoding is not supported`
			);
		}
		this.#encoding = encoding;
		this.#isFatal = !!options.fatal;
		this.#keepsMark = !!options.ignoreBOM;
	}

	get encoding() {
		return this.#encoding;
	}

	get fatal() {
		return this.#isFatal;
	}

	get ignoreBOM() {
		return this.#keepsMark;
	}

	decode(input = undefined, options = {}) {
		let bytes = bytesOf(input);
		const isStream = !!options.stream;
		if (this.#rest.length > 0) {
			const all = new Uint8Array(this.#rest.length + bytes.length);
			all.set(this.#rest);
			all.set(bytes, this.#rest.length);
			bytes = all;
		}
		const isWide = this.#encoding === "utf-16le";
		const left = isStream
			? isWide
				? bytes.length % 2
				: this.#encoding === UTF8
					? unfinished(bytes)
					: 0
			: 0;
		this.#rest = bytes.slice(bytes.length - left);
		const end = bytes.length - left;
		let text;
		if (this.#encoding === UTF8) {
			text = runtime.readUtf8(bytes, 0, end, this.#isFatal);
			if (text === undefined) {
				throw makeError(
					TypeError,
					"ERR_ENCODING_INVALID_ENCODED_DATA",
					"The encoded data was not valid for encoding utf-8"
				);
			}
		} else if (isWide) {
			text = runtime.readUnits(bytes, 0, end >> 1, 2);
			if (end % 2 === 1) text += "\uFFFD";
			text = text.toWellFormed();
		} else {
			text = runtime
				.readUnits(bytes, 0, end, 1)
				.replace(
					/[\u0080-\u009F]/g,
					(unit) => WINDOWS_1252[unit.charCodeAt(0) - 128]
				);
		}
		if (!this.#isStarted && !this.#keepsMark && text[0] === "\uFEFF") {
			text = text.slice(1);
		}
		this.#isStarted = isStream;
		return text;
	}
}

for (const [Class, name] of [
	[TextEncoder, "TextEncoder"],
	[TextDecoder, "TextDecoder"]
]) {
	Object.defineProperty(Class.prototype, Symbol.toStringTag, {
		value: name,
		configurable: true
	});
}

module.exports = { TextDecoder, TextEncoder };
