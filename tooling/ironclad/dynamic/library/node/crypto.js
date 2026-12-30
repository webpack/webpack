/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore ripemd

/**
 * `crypto`, only what names and compares content: the hashes MD5, SHA-1, SHA-2
 * and RIPEMD-160, what is built on them, and random bytes, which are the
 * system's own.
 */

const { Buffer } = require("./buffer");
const {
	checkFunction,
	makeError,
	notSupported,
	outOfRange,
	wrongType
} = require("./errors");
const { RANDOM_BYTES, ask } = require("./system");

/**
 * @param {unknown} data bytes
 * @param {string} name what the argument is called
 * @returns {Uint8Array} them
 */
const bytesOf = (data, name) => {
	if (ArrayBuffer.isView(data)) {
		return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
	}
	if (data instanceof ArrayBuffer) return new Uint8Array(data);
	throw wrongType(
		name,
		["ArrayBuffer", "Buffer", "TypedArray", "DataView"],
		data
	);
};

const timingSafeEqual = (
	/** @type {ArrayBufferView} */ first,
	/** @type {ArrayBufferView} */ second
) => {
	const own = bytesOf(first, "buf1");
	const other = bytesOf(second, "buf2");
	if (own.length !== other.length) {
		throw makeError(
			RangeError,
			"ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH",
			"Input buffers must have the same byte length"
		);
	}
	let difference = 0;
	for (let i = 0; i < own.length; i++) difference |= own[i] ^ other[i];
	return difference === 0;
};

/**
 * @param {number} count how many
 * @returns {Buffer} random bytes
 */
const randomBytesSync = (count) => {
	if (typeof count !== "number") throw wrongType("size", "number", count);
	if (!(count >= 0 && count <= 2147483647)) {
		throw outOfRange("size", ">= 0 && <= 2147483647", count);
	}
	const bytes = ask(RANDOM_BYTES, `${count}`);
	if (typeof bytes === "number") {
		throw new TypeError("the system has no random bytes");
	}
	return Buffer.from(bytes.buffer);
};

/**
 * @param {number} count how many
 * @param {((error: null, bytes: Buffer) => void)=} callback what is given them, later
 * @returns {Buffer | undefined} random bytes, when nothing else is given them
 */
const randomBytes = (count, callback) => {
	const bytes = randomBytesSync(count);
	if (callback === undefined) return bytes;
	checkFunction(callback, "callback");
	setImmediate(() => {
		callback(null, bytes);
	});
	return undefined;
};

/**
 * @param {ArrayBufferView} view a view
 * @param {number} offset where the random bytes start
 * @param {number} length how many there are
 * @returns {ArrayBufferView} it, with them
 */
const randomFillSync = (
	view,
	offset = 0,
	length = view.byteLength - offset
) => {
	new Uint8Array(view.buffer, view.byteOffset + offset, length).set(
		randomBytesSync(length)
	);
	return view;
};

/**
 * @template {ArrayBufferView} T
 * @param {T} view a view
 * @returns {T} it, filled with random bytes
 */
const fillRandom = (view) => {
	new Uint8Array(view.buffer, view.byteOffset, view.byteLength).set(
		randomBytes(view.byteLength)
	);
	return view;
};

/**
 * @returns {string} a random UUID
 */
const randomUUID = () => {
	const bytes = randomBytes(16);
	bytes[6] = (bytes[6] & 15) | 64;
	bytes[8] = (bytes[8] & 63) | 128;
	return bytes
		.toString("hex")
		.replace(/^(.{8})(.{4})(.{4})(.{4})/, "$1-$2-$3-$4-");
};

/** @type {Record<string, Function>} */
const hashes = {};
try {
	Object.assign(hashes, require("./crypto-hashes"));
} catch (error) {
	if (error.code !== "MODULE_NOT_FOUND") throw error;
	for (const name of [
		"Hash",
		"Hmac",
		"createHash",
		"createHmac",
		"getHashes",
		"hash",
		"pbkdf2",
		"pbkdf2Sync"
	]) {
		hashes[name] = function () {
			throw notSupported(`crypto.${name} of a program that names none`);
		};
	}
}

module.exports = {
	...hashes,
	getRandomValues: fillRandom,
	pseudoRandomBytes: randomBytes,
	randomBytes,
	randomFill(/** @type {unknown[]} */ ...args) {
		const callback = args.pop();
		checkFunction(callback, "callback");
		const view = randomFillSync(...args);
		setImmediate(() => {
			callback(null, view);
		});
	},
	randomFillSync,
	randomInt: (/** @type {number} */ least, /** @type {number=} */ most) => {
		const from = most === undefined ? 0 : least;
		const range = (most === undefined ? least : most) - from;
		if (!(range > 0 && range <= 2 ** 48)) {
			throw outOfRange("max", `> ${from} && <= ${from + 2 ** 48}`, most);
		}
		// Drawn again above the last whole multiple, or the low ones come up more.
		const limit = 2 ** 48 - (2 ** 48 % range);
		let drawn;
		do {
			drawn = randomBytesSync(6).readUIntBE(0, 6);
		} while (drawn >= limit);
		return from + (drawn % range);
	},
	randomUUID,
	timingSafeEqual,
	webcrypto: { getRandomValues: fillRandom, randomUUID }
};
