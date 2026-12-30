/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The methods of `Uint8Array` that read and write bytes as base64 and as
 * hexadecimal digits.
 */

const { defineMethods } = require("./define");
const { SyntaxError, TypeError, showPlain } = require("./errors");
const { lengthOf, newTyped } = require("./typed-arrays");

const CLASS_UINT8_ARRAY = 94;
const UINT8_ARRAY_PROTOTYPE = 253;
const UNLIMITED = 9007199254740991;

/**
 * What a text was read as.
 * @typedef {object} Reading
 * @property {number} read how many of its units were read
 * @property {number[]} bytes what they stand for
 * @property {Error | undefined} error what is wrong with the next ones
 */

/**
 * @param {unknown} value `this` of a method
 * @param {string} name the method's name
 * @returns {Uint8Array} it
 */
const checkBytes = (value, name) => {
	if (runtime.classOf(value) !== CLASS_UINT8_ARRAY) {
		throw new TypeError(
			`Method Uint8Array.prototype.${name} called on incompatible receiver ${showPlain(value)}`
		);
	}
	return value;
};

/**
 * @param {unknown} value what is to be read
 * @returns {string} it, a string
 */
const checkText = (value) => {
	if (typeof value !== "string") {
		throw new TypeError(`${showPlain(value)} is not a string`);
	}
	return value;
};

/**
 * @param {unknown} value a method's options
 * @returns {object} them, an object
 */
const checkOptions = (value) => {
	if (value === undefined) return runtime.newObject(null, 0);
	if (!runtime.isObject(value)) {
		throw new TypeError(`${showPlain(value)} is not an object`);
	}
	return value;
};

/**
 * @param {object} options a method's options
 * @returns {boolean} whether the alphabet is the one for URLs
 */
const isForUrls = (options) => {
	const { alphabet } = options;
	if (alphabet === undefined || alphabet === "base64") return false;
	if (alphabet === "base64url") return true;
	throw new TypeError(`Invalid alphabet: ${showPlain(alphabet)}`);
};

/**
 * @param {string} text a text
 * @param {number} from a place in it
 * @returns {number} the first place from there that is no white space
 */
const skipSpace = (text, from) => {
	const { length } = text;
	let at = from;
	while (at < length) {
		const unit = runtime.unitAt(text, at);
		if (
			unit !== 32 &&
			unit !== 9 &&
			unit !== 10 &&
			unit !== 12 &&
			unit !== 13
		) {
			break;
		}
		at++;
	}
	return at;
};

/**
 * @param {number} unit a unit
 * @param {boolean} isUrl whether the alphabet is the one for URLs
 * @returns {number} the six bits it stands for, `-1` for none
 */
const bitsOf = (unit, isUrl) => {
	if (unit >= 65 && unit <= 90) return unit - 65;
	if (unit >= 97 && unit <= 122) return unit - 71;
	if (unit >= 48 && unit <= 57) return unit + 4;
	if (unit === (isUrl ? 45 : 43)) return 62;
	return unit === (isUrl ? 95 : 47) ? 63 : -1;
};

/**
 * `FromBase64`.
 * @param {string} text the text
 * @param {boolean} isUrl whether the alphabet is the one for URLs
 * @param {string} last how the last units are read when they are fewer than four
 * @param {number} limit how many bytes there is room for
 * @returns {Reading} what it was read as
 */
const readBase64 = (text, isUrl, last, limit) => {
	/** @type {number[]} */
	const bytes = [];
	const { length } = text;
	let read = 0;
	if (limit === 0) return { read, bytes, error: undefined };
	const fail = (message) => ({ read, bytes, error: new SyntaxError(message) });
	let word = 0;
	let count = 0;
	let at = 0;
	// The bytes of two or three units, whose last bits belong to none.
	const readPart = () => {
		runtime.push(bytes, (word >> (count === 2 ? 4 : 10)) & 255);
		if (count === 3) runtime.push(bytes, (word >> 2) & 255);
	};
	for (;;) {
		at = skipSpace(text, at);
		if (at === length) {
			if (count > 0) {
				if (last === "stop-before-partial") {
					return { read, bytes, error: undefined };
				}
				if (last === "strict" || count === 1) {
					return fail("The base64 text ends inside a group of four");
				}
				readPart();
			}
			return { read: length, bytes, error: undefined };
		}
		const unit = runtime.unitAt(text, at++);
		if (unit === 61) {
			if (count < 2) return fail("The base64 text has padding out of place");
			at = skipSpace(text, at);
			if (count === 2) {
				if (at === length) {
					if (last === "stop-before-partial") {
						return { read, bytes, error: undefined };
					}
					return fail("The base64 text lacks padding");
				}
				if (runtime.unitAt(text, at) === 61) at = skipSpace(text, at + 1);
			}
			if (at < length) return fail("The base64 text goes on after its padding");
			if (last === "strict" && (word & (count === 2 ? 15 : 3)) !== 0) {
				return fail("The base64 text has bits past its last byte");
			}
			readPart();
			return { read: length, bytes, error: undefined };
		}
		const bits = bitsOf(unit, isUrl);
		if (bits === -1) return fail("The base64 text has a unit of no meaning");
		const left = limit - bytes.length;
		if ((left === 1 && count === 2) || (left === 2 && count === 3)) {
			return { read, bytes, error: undefined };
		}
		word = (word << 6) | bits;
		count++;
		if (count === 4) {
			runtime.push(bytes, (word >> 16) & 255);
			runtime.push(bytes, (word >> 8) & 255);
			runtime.push(bytes, word & 255);
			word = 0;
			count = 0;
			read = at;
			if (bytes.length === limit) return { read, bytes, error: undefined };
		}
	}
};

/**
 * @param {number} unit a unit
 * @returns {number} the hexadecimal digit it is, `-1` for none
 */
const digitOf = (unit) => {
	if (unit >= 48 && unit <= 57) return unit - 48;
	const letter = unit | 32;
	return letter >= 97 && letter <= 102 ? letter - 87 : -1;
};

/**
 * `FromHex`.
 * @param {string} text the text
 * @param {number} limit how many bytes there is room for
 * @returns {Reading} what it was read as
 */
const readHexadecimal = (text, limit) => {
	/** @type {number[]} */
	const bytes = [];
	const { length } = text;
	if (length % 2 !== 0) {
		throw new SyntaxError("The hexadecimal text has an odd number of digits");
	}
	let read = 0;
	while (read < length && bytes.length < limit) {
		const high = digitOf(runtime.unitAt(text, read));
		const low = digitOf(runtime.unitAt(text, read + 1));
		if (high === -1 || low === -1) {
			const error = new SyntaxError(
				"The hexadecimal text has a unit that is no digit"
			);
			return { read, bytes, error };
		}
		runtime.push(bytes, high * 16 + low);
		read += 2;
	}
	return { read, bytes, error: undefined };
};

/**
 * @param {Reading} reading what a text was read as
 * @returns {Uint8Array} its bytes
 */
const makeBytes = ({ bytes, error }) => {
	if (error !== undefined) throw error;
	const made = newTyped(CLASS_UINT8_ARRAY, bytes.length);
	for (let i = 0; i < bytes.length; i++) runtime.setViewAt(made, i, bytes[i]);
	return made;
};

/**
 * @param {Uint8Array} target where the bytes go
 * @param {Reading} reading what a text was read as
 * @returns {{ read: number, written: number }} how much of both was used
 */
const setBytes = (target, { read, bytes, error }) => {
	for (let i = 0; i < bytes.length; i++) {
		runtime.setViewAt(target, i, bytes[i]);
	}
	if (error !== undefined) throw error;
	return { read, written: bytes.length };
};

/**
 * @param {object} options a method's options
 * @returns {string} how the last units are read when they are fewer than four
 */
const lastOf = (options) => {
	const { lastChunkHandling: last } = options;
	if (last === undefined) return "loose";
	if (last === "loose" || last === "strict" || last === "stop-before-partial") {
		return last;
	}
	throw new TypeError(`Invalid lastChunkHandling: ${showPlain(last)}`);
};

/**
 * @param {Uint8Array} target an array to write
 * @param {string} name the method's name
 * @returns {void}
 */
const checkMutable = (target, name) => {
	if (runtime.isImmutable(runtime.dataOf(target))) {
		throw new TypeError(
			`Cannot perform Uint8Array.prototype.${name} on an immutable ArrayBuffer`
		);
	}
};

const prototype = runtime.intrinsic(UINT8_ARRAY_PROTOTYPE);
defineMethods(prototype.constructor, {
	fromBase64(string, options = undefined) {
		const text = checkText(string);
		const given = checkOptions(options);
		const isUrl = isForUrls(given);
		return makeBytes(readBase64(text, isUrl, lastOf(given), UNLIMITED));
	},
	fromHex(string) {
		return makeBytes(readHexadecimal(checkText(string), UNLIMITED));
	}
});

/**
 * @param {number} bits six bits
 * @param {boolean} isUrl whether the alphabet is the one for URLs
 * @returns {number} the unit that stands for them
 */
const unitOf = (bits, isUrl) => {
	if (bits < 26) return bits + 65;
	if (bits < 52) return bits + 71;
	if (bits < 62) return bits - 4;
	if (bits === 62) return isUrl ? 45 : 43;
	return isUrl ? 95 : 47;
};

defineMethods(prototype, {
	setFromBase64(string, options = undefined) {
		const name = "setFromBase64";
		const target = checkBytes(this, name);
		checkMutable(target, name);
		const text = checkText(string);
		const given = checkOptions(options);
		const isUrl = isForUrls(given);
		const last = lastOf(given);
		const limit = lengthOf(target, `Uint8Array.prototype.${name}`);
		return setBytes(target, readBase64(text, isUrl, last, limit));
	},
	setFromHex(string) {
		const name = "setFromHex";
		const target = checkBytes(this, name);
		checkMutable(target, name);
		const text = checkText(string);
		const limit = lengthOf(target, `Uint8Array.prototype.${name}`);
		return setBytes(target, readHexadecimal(text, limit));
	},
	toBase64(options = undefined) {
		const view = checkBytes(this, "toBase64");
		const given = checkOptions(options);
		const isUrl = isForUrls(given);
		const isBare = runtime.toBoolean(given.omitPadding);
		const length = lengthOf(view, "Uint8Array.prototype.toBase64");
		/** @type {number[]} */
		const units = [];
		for (let i = 0; i < length; i += 3) {
			const count = length - i < 3 ? length - i : 3;
			const word =
				(runtime.viewAt(view, i) << 16) |
				(count > 1 ? runtime.viewAt(view, i + 1) << 8 : 0) |
				(count > 2 ? runtime.viewAt(view, i + 2) : 0);
			for (let j = 0; j < 4; j++) {
				if (j <= count) {
					runtime.push(units, unitOf((word >> (18 - j * 6)) & 63, isUrl));
				} else if (!isBare) {
					runtime.push(units, 61);
				}
			}
		}
		return units.length === 0 ? "" : runtime.textOfUnits(units);
	},
	toHex() {
		const view = checkBytes(this, "toHex");
		const length = lengthOf(view, "Uint8Array.prototype.toHex");
		/** @type {number[]} */
		const units = [];
		for (let i = 0; i < length; i++) {
			const byte = runtime.viewAt(view, i);
			const high = byte >> 4;
			const low = byte & 15;
			runtime.push(units, high < 10 ? high + 48 : high + 87);
			runtime.push(units, low < 10 ? low + 48 : low + 87);
		}
		return units.length === 0 ? "" : runtime.textOfUnits(units);
	}
});
