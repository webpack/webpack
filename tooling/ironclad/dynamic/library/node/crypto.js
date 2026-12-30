/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `crypto`, only what names and compares content: the hashes MD5, SHA-1 and
 * SHA-256, and random bytes, which are the system's own.
 */

const { Buffer } = require("./buffer");
const { checkString, makeError, outOfRange, wrongType } = require("./errors");
const { RANDOM_BYTES, ask } = require("./system");

const BLOCK = 64;

/**
 * @param {number} word 32 bits
 * @param {number} count how far
 * @returns {number} them turned left
 */
const rotate = (word, count) => (word << count) | (word >>> (32 - count));

/**
 * A hash: what it starts from, and what it does with each 64 bytes.
 * @typedef {object} Algorithm
 * @property {boolean} isLittle whether a word's low byte comes first
 * @property {number[]} start its first state
 * @property {(state: Int32Array, words: Int32Array) => void} mix changes the state by sixteen words
 */

const SINES = Array.from({ length: 64 }, (_, i) =>
	Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32)
);
const TURNS = [
	[7, 12, 17, 22],
	[5, 9, 14, 20],
	[4, 11, 16, 23],
	[6, 10, 15, 21]
];

/** @type {Algorithm} */
const md5 = {
	isLittle: true,
	start: [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476],
	mix(state, words) {
		let [a, b, c, d] = state;
		for (let i = 0; i < 64; i++) {
			const round = i >> 4;
			let mixed;
			let at;
			if (round === 0) {
				mixed = (b & c) | (~b & d);
				at = i;
			} else if (round === 1) {
				mixed = (d & b) | (~d & c);
				at = (5 * i + 1) % 16;
			} else if (round === 2) {
				mixed = b ^ c ^ d;
				at = (3 * i + 5) % 16;
			} else {
				mixed = c ^ (b | ~d);
				at = (7 * i) % 16;
			}
			const sum = (a + mixed + SINES[i] + words[at]) | 0;
			a = d;
			d = c;
			c = b;
			b = (b + rotate(sum, TURNS[round][i % 4])) | 0;
		}
		state[0] += a;
		state[1] += b;
		state[2] += c;
		state[3] += d;
	}
};

/** @type {Algorithm} */
const sha1 = {
	isLittle: false,
	start: [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0],
	mix(state, words) {
		const all = new Int32Array(80);
		all.set(words);
		for (let i = 16; i < 80; i++) {
			all[i] = rotate(all[i - 3] ^ all[i - 8] ^ all[i - 14] ^ all[i - 16], 1);
		}
		let [a, b, c, d, e] = state;
		for (let i = 0; i < 80; i++) {
			const mixed =
				i < 20
					? ((b & c) | (~b & d)) + 0x5a827999
					: i < 40
						? (b ^ c ^ d) + 0x6ed9eba1
						: i < 60
							? ((b & c) | (b & d) | (c & d)) + 0x8f1bbcdc
							: (b ^ c ^ d) + 0xca62c1d6;
			const sum = (rotate(a, 5) + mixed + e + all[i]) | 0;
			e = d;
			d = c;
			c = rotate(b, 30);
			b = a;
			a = sum;
		}
		state[0] += a;
		state[1] += b;
		state[2] += c;
		state[3] += d;
		state[4] += e;
	}
};

/** @type {number[]} */
const primes = [];
for (let number = 2; primes.length < 64; number++) {
	if (primes.every((prime) => number % prime !== 0)) primes.push(number);
}
const fractionOf = (/** @type {number} */ value) =>
	Math.floor((value - Math.floor(value)) * 2 ** 32);
const ROOTS = Int32Array.from(primes, (prime) => fractionOf(Math.cbrt(prime)));

/** @type {Algorithm} */
const sha256 = {
	isLittle: false,
	start: primes.slice(0, 8).map((prime) => fractionOf(Math.sqrt(prime))),
	mix(state, words) {
		const all = new Int32Array(64);
		all.set(words);
		for (let i = 16; i < 64; i++) {
			const early = all[i - 15];
			const late = all[i - 2];
			all[i] =
				all[i - 16] +
				all[i - 7] +
				(rotate(early, 25) ^ rotate(early, 14) ^ (early >>> 3)) +
				(rotate(late, 15) ^ rotate(late, 13) ^ (late >>> 10));
		}
		let [a, b, c, d, e, f, g, h] = state;
		for (let i = 0; i < 64; i++) {
			const first =
				(h +
					(rotate(e, 26) ^ rotate(e, 21) ^ rotate(e, 7)) +
					((e & f) ^ (~e & g)) +
					ROOTS[i] +
					all[i]) |
				0;
			const second =
				(rotate(a, 30) ^ rotate(a, 19) ^ rotate(a, 10)) +
				((a & b) ^ (a & c) ^ (b & c));
			h = g;
			g = f;
			f = e;
			e = (d + first) | 0;
			d = c;
			c = b;
			b = a;
			a = (first + second) | 0;
		}
		for (const [i, word] of [a, b, c, d, e, f, g, h].entries()) {
			state[i] += word;
		}
	}
};

/** @type {Record<string, Algorithm>} */
const ALGORITHMS = { md5, sha1, sha256 };

class Hash {
	/** @type {Algorithm} */
	#algorithm;

	#state;

	#rest = new Uint8Array(0);

	#length = 0;

	#isDone = false;

	constructor(algorithm) {
		this.#algorithm = algorithm;
		this.#state = Int32Array.from(algorithm.start, (word) => word | 0);
	}

	/**
	 * @param {Uint8Array} bytes whole blocks of the content
	 * @returns {void}
	 */
	#mix(bytes) {
		const { isLittle, mix } = this.#algorithm;
		const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
		const words = new Int32Array(16);
		for (let at = 0; at < bytes.length; at += BLOCK) {
			for (let i = 0; i < 16; i++) {
				words[i] = view.getInt32(at + i * 4, isLittle);
			}
			mix(this.#state, words);
		}
	}

	update(data, encoding = undefined) {
		if (this.#isDone) {
			throw makeError(
				Error,
				"ERR_CRYPTO_HASH_FINALIZED",
				"Digest already called"
			);
		}
		if (typeof data !== "string" && !ArrayBuffer.isView(data)) {
			throw wrongType(
				"data",
				["string", "Buffer", "TypedArray", "DataView"],
				data
			);
		}
		const added =
			typeof data === "string"
				? Buffer.from(data, encoding)
				: new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
		this.#length += added.length;
		const bytes =
			this.#rest.length === 0 ? added : Buffer.concat([this.#rest, added]);
		const end = bytes.length - (bytes.length % BLOCK);
		this.#mix(bytes.subarray(0, end));
		this.#rest = bytes.slice(end);
		return this;
	}

	digest(encoding = undefined) {
		if (this.#isDone) {
			throw makeError(
				Error,
				"ERR_CRYPTO_HASH_FINALIZED",
				"Digest already called"
			);
		}
		this.#isDone = true;
		const { isLittle } = this.#algorithm;
		const length = this.#rest.length;
		const last = new Uint8Array(length < BLOCK - 8 ? BLOCK : BLOCK * 2);
		last.set(this.#rest);
		last[length] = 128;
		const view = new DataView(last.buffer);
		const low = (this.#length % 2 ** 29) * 8;
		const high = Math.floor(this.#length / 2 ** 29);
		view.setUint32(last.length - 8, isLittle ? low : high, isLittle);
		view.setUint32(last.length - 4, isLittle ? high : low, isLittle);
		this.#mix(last);
		const digest = Buffer.alloc(this.#state.length * 4);
		const words = new DataView(digest.buffer);
		for (const [i, word] of this.#state.entries()) {
			words.setInt32(i * 4, word, isLittle);
		}
		return encoding === undefined || encoding === "buffer"
			? digest
			: digest.toString(encoding);
	}
}

/**
 * @param {string} name a hash's name, any case
 * @returns {Hash} it, of nothing yet
 */
const createHash = (name) => {
	checkString(name, "algorithm");
	const known = name.toLowerCase().replace("-", "");
	if (!Object.prototype.hasOwnProperty.call(ALGORITHMS, known)) {
		throw new Error(
			`Digest method not supported: the dynamic mode has md5, sha1 and sha256, not ${name}`
		);
	}
	return new Hash(ALGORITHMS[known]);
};

/**
 * @param {number} count how many
 * @returns {Buffer} random bytes
 */
const randomBytes = (count) => {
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

module.exports = {
	Hash,
	createHash,
	getHashes: () => Object.keys(ALGORITHMS),
	getRandomValues: fillRandom,
	randomBytes,
	randomFillSync: fillRandom,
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
			drawn = randomBytes(6).readUIntBE(0, 6);
		} while (drawn >= limit);
		return from + (drawn % range);
	},
	randomUUID,
	webcrypto: { getRandomValues: fillRandom, randomUUID }
};
