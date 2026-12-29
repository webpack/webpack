/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `encodeURI`, `encodeURIComponent` and their inverses, `escape` and `unescape`.
 */

const { defineMethods } = require("./define");
const { URIError } = require("./errors");

const DIGITS = "0123456789ABCDEF";
const PERCENT = 37;
// What the functions leave as it is, most of them beside the letters and digits.
const UNRESERVED = "-_.!~*'()";
const RESERVED = ";/?:@&=+$,";
const NOT_ESCAPED = "@*_+-./";

/**
 * @param {string} extra some units
 * @param {boolean} hasWords whether the letters and digits are among them too
 * @returns {boolean[]} whether each unit below 128 is one of them
 */
const makeSet = (extra, hasWords) => {
	const set = [];
	for (let unit = 0; unit < 128; unit++) {
		const isIn =
			(hasWords &&
				((unit >= 48 && unit <= 57) ||
					(unit >= 65 && unit <= 90) ||
					(unit >= 97 && unit <= 122))) ||
			runtime.findText(extra, runtime.textOfPoint(unit), 0) !== -1;
		runtime.push(set, isIn);
	}
	return set;
};

const componentSet = makeSet(UNRESERVED, true);
const uriSet = makeSet(`${UNRESERVED + RESERVED}#`, true);
const reservedSet = makeSet(`${RESERVED}#`, false);
const escapeSet = makeSet(NOT_ESCAPED, true);

/**
 * @param {number} byte a byte
 * @returns {string} it as `%` and two digits
 */
const percentOf = (byte) =>
	`%${runtime.unitTextAt(DIGITS, byte >> 4)}${runtime.unitTextAt(DIGITS, byte & 15)}`;

/**
 * `Encode`.
 * @param {string} text a string
 * @param {boolean[]} kept the units left as they are
 * @returns {string} it with every other one's UTF-8 in digits
 */
const encode = (text, kept) => {
	const { length } = text;
	let result = "";
	let from = 0;
	let at = 0;
	while (at < length) {
		const point = runtime.pointAt(text, at);
		if (point < 128 && kept[point]) {
			at++;
			continue;
		}
		if (point >= 55296 && point <= 57343) {
			throw new URIError("URI malformed");
		}
		result += runtime.sliceText(text, from, at);
		if (point < 128) {
			result += percentOf(point);
		} else if (point < 2048) {
			result += percentOf(192 | (point >> 6)) + percentOf(128 | (point & 63));
		} else {
			result +=
				point < 65536
					? percentOf(224 | (point >> 12))
					: percentOf(240 | (point >> 18)) +
						percentOf(128 | ((point >> 12) & 63));
			result +=
				percentOf(128 | ((point >> 6) & 63)) + percentOf(128 | (point & 63));
		}
		at += point > 65535 ? 2 : 1;
		from = at;
	}
	return from === 0 ? text : result + runtime.sliceText(text, from, length);
};

/**
 * @param {string} text a string
 * @param {number} from where some digits may be
 * @param {number} count how many
 * @returns {number} the number they write in hexadecimal, `-1` when they are not all there
 */
const readDigits = (text, from, count) => {
	if (from + count > text.length) return -1;
	let value = 0;
	for (let i = from; i < from + count; i++) {
		const unit = runtime.unitAt(text, i);
		const letter = unit | 32;
		if (unit >= 48 && unit <= 57) value = value * 16 + unit - 48;
		else if (letter >= 97 && letter <= 102) value = value * 16 + letter - 87;
		else return -1;
	}
	return value;
};

/**
 * @param {string} text a string
 * @param {number} at where a `%` should be
 * @returns {number} the byte written there
 */
const byteAt = (text, at) => {
	const byte =
		at < text.length && runtime.unitAt(text, at) === PERCENT
			? readDigits(text, at + 1, 2)
			: -1;
	if (byte === -1) throw new URIError("URI malformed");
	return byte;
};

/**
 * `Decode`.
 * @param {string} text a string
 * @param {boolean[] | undefined} kept the units whose digits are left as they are
 * @returns {string} it with the other ones read
 */
const decode = (text, kept) => {
	let result = "";
	let from = 0;
	let at = runtime.findText(text, "%", 0);
	while (at !== -1) {
		const first = byteAt(text, at);
		let end = at + 3;
		let point = first;
		if (first >= 128) {
			const count = first >= 240 ? 4 : first >= 224 ? 3 : 2;
			if (first < 194 || first > 244) throw new URIError("URI malformed");
			point = first & (127 >> count);
			for (let i = 1; i < count; i++) {
				const next = byteAt(text, end);
				if (next >> 6 !== 2) throw new URIError("URI malformed");
				point = (point << 6) | (next & 63);
				end += 3;
			}
			// One written longer than it needs, a surrogate, or past the last one.
			if (
				(count === 3 && point < 2048) ||
				(point >= 55296 && point <= 57343) ||
				(count === 4 && (point < 65536 || point > 1114111))
			) {
				throw new URIError("URI malformed");
			}
		}
		if (point >= 128 || kept === undefined || !kept[point]) {
			result += runtime.sliceText(text, from, at) + runtime.textOfPoint(point);
			from = end;
		}
		at = runtime.findText(text, "%", end);
	}
	return from === 0
		? text
		: result + runtime.sliceText(text, from, text.length);
};

defineMethods(runtime.GLOBAL_OBJECT(), {
	decodeURI(encodedURI) {
		return decode(runtime.toText(encodedURI), reservedSet);
	},
	decodeURIComponent(encodedURIComponent) {
		return decode(runtime.toText(encodedURIComponent), undefined);
	},
	encodeURI(uri) {
		return encode(runtime.toText(uri), uriSet);
	},
	encodeURIComponent(uriComponent) {
		return encode(runtime.toText(uriComponent), componentSet);
	},
	escape(string) {
		const text = runtime.toText(string);
		const { length } = text;
		let result = "";
		let from = 0;
		for (let i = 0; i < length; i++) {
			const unit = runtime.unitAt(text, i);
			if (unit < 128 && escapeSet[unit]) continue;
			result += runtime.sliceText(text, from, i);
			result +=
				unit < 256
					? percentOf(unit)
					: `%u${runtime.sliceText(percentOf(unit >> 8), 1, 3)}${runtime.sliceText(percentOf(unit & 255), 1, 3)}`;
			from = i + 1;
		}
		return from === 0 ? text : result + runtime.sliceText(text, from, length);
	},
	unescape(string) {
		const text = runtime.toText(string);
		let result = "";
		let from = 0;
		let at = runtime.findText(text, "%", 0);
		while (at !== -1) {
			const isLong =
				at + 1 < text.length && runtime.unitAt(text, at + 1) === 117;
			const unit = isLong
				? readDigits(text, at + 2, 4)
				: readDigits(text, at + 1, 2);
			const end = unit === -1 ? at + 1 : at + (isLong ? 6 : 3);
			if (unit !== -1) {
				result += runtime.sliceText(text, from, at) + runtime.textOfPoint(unit);
				from = end;
			}
			at = runtime.findText(text, "%", end);
		}
		return from === 0
			? text
			: result + runtime.sliceText(text, from, text.length);
	}
});
