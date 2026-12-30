/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore ripemd ossl

/**
 * The hashes of `crypto` and what is built on them, a file of its own: a
 * program that names none of them is not linked with it.
 */

const { Buffer } = require("./buffer");
const {
	checkFunction,
	checkString,
	makeError,
	outOfRange,
	wrongType
} = require("./errors");

/**
 * @param {number} word 32 bits
 * @param {number} count how far
 * @returns {number} them turned left
 */
const rotate = (word, count) => (word << count) | (word >>> (32 - count));

/**
 * A hash: what it starts from, and what it does with each block of sixteen
 * words, or of thirty-two, half words of 64 bits.
 * @typedef {object} Algorithm
 * @property {number=} block how many bytes a block has, 64 by default
 * @property {number=} length how many bytes of the last state it gives, by default all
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
for (let number = 2; primes.length < 80; number++) {
	if (primes.every((prime) => number % prime !== 0)) primes.push(number);
}

/**
 * @param {number} number a prime
 * @param {bigint} degree the degree of the root, 2 or 3
 * @returns {bigint} the first 64 bits after the point of that root
 */
const rootBits = (number, degree) => {
	// The largest whole number whose power is not above the prime's, all shifted.
	const target = BigInt(number) << (64n * degree);
	let root = 0n;
	for (let bit = 1n << 68n; bit > 0n; bit >>= 1n) {
		if ((root + bit) ** degree <= target) root += bit;
	}
	return BigInt.asUintN(64, root);
};

/**
 * @param {bigint[]} values numbers of 64 bits
 * @returns {number[]} their halves, the high one first
 */
const halves = (values) =>
	values.flatMap((value) => [
		Number(BigInt.asIntN(32, value >> 32n)),
		Number(BigInt.asIntN(32, value))
	]);

const CUBE_ROOTS = Int32Array.from(
	halves(primes.map((prime) => rootBits(prime, 3n)))
);
// SHA-256 has the high halves of the first ones.
const ROOTS = Int32Array.from({ length: 64 }, (_, i) => CUBE_ROOTS[i * 2]);
const SQUARE_ROOTS = halves(
	primes.slice(0, 16).map((prime) => rootBits(prime, 2n))
);

/** @type {Algorithm} */
const sha256 = {
	isLittle: false,
	start: SQUARE_ROOTS.filter((_, i) => i < 16 && i % 2 === 0),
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

/** @type {Algorithm} */
const sha224 = {
	...sha256,
	length: 28,
	start: SQUARE_ROOTS.filter((_, i) => i > 16 && i % 2 === 1)
};

/** @type {Algorithm} */
const sha512 = {
	isLittle: false,
	block: 128,
	start: SQUARE_ROOTS.slice(0, 16),
	mix(state, words) {
		// Both halves of each word in turn, the high one first.
		const all = new Int32Array(160);
		all.set(words);
		for (let i = 32; i < 160; i += 2) {
			const [high, low] = [all[i - 30], all[i - 29]];
			const [highLate, lowLate] = [all[i - 4], all[i - 3]];
			const lowSum =
				(all[i - 31] >>> 0) +
				(all[i - 13] >>> 0) +
				((((low >>> 1) | (high << 31)) ^
					((low >>> 8) | (high << 24)) ^
					((low >>> 7) | (high << 25))) >>>
					0) +
				((((lowLate >>> 19) | (highLate << 13)) ^
					((highLate >>> 29) | (lowLate << 3)) ^
					((lowLate >>> 6) | (highLate << 26))) >>>
					0);
			all[i + 1] = lowSum;
			all[i] =
				all[i - 32] +
				all[i - 14] +
				(((high >>> 1) | (low << 31)) ^
					((high >>> 8) | (low << 24)) ^
					(high >>> 7)) +
				(((highLate >>> 19) | (lowLate << 13)) ^
					((lowLate >>> 29) | (highLate << 3)) ^
					(highLate >>> 6)) +
				Math.floor(lowSum / 2 ** 32);
		}
		const own = Int32Array.from(state);
		for (let i = 0; i < 160; i += 2) {
			const [e, eLow] = [own[8], own[9]];
			const lowFirst =
				(own[15] >>> 0) +
				((((eLow >>> 14) | (e << 18)) ^
					((eLow >>> 18) | (e << 14)) ^
					((e >>> 9) | (eLow << 23))) >>>
					0) +
				(((eLow & own[11]) ^ (~eLow & own[13])) >>> 0) +
				(CUBE_ROOTS[i + 1] >>> 0) +
				(all[i + 1] >>> 0);
			const first =
				(own[14] +
					(((e >>> 14) | (eLow << 18)) ^
						((e >>> 18) | (eLow << 14)) ^
						((eLow >>> 9) | (e << 23))) +
					((e & own[10]) ^ (~e & own[12])) +
					CUBE_ROOTS[i] +
					all[i] +
					Math.floor(lowFirst / 2 ** 32)) |
				0;
			const [a, aLow] = [own[0], own[1]];
			const lowSecond =
				((((aLow >>> 28) | (a << 4)) ^
					((a >>> 2) | (aLow << 30)) ^
					((a >>> 7) | (aLow << 25))) >>>
					0) +
				(((aLow & own[3]) ^ (aLow & own[5]) ^ (own[3] & own[5])) >>> 0);
			const second =
				((((a >>> 28) | (aLow << 4)) ^
					((aLow >>> 2) | (a << 30)) ^
					((aLow >>> 7) | (a << 25))) +
					((a & own[2]) ^ (a & own[4]) ^ (own[2] & own[4])) +
					Math.floor(lowSecond / 2 ** 32)) |
				0;
			own.copyWithin(2, 0, 14);
			const lowNext = (own[9] >>> 0) + (lowFirst % 2 ** 32);
			own[9] = lowNext;
			own[8] += first + Math.floor(lowNext / 2 ** 32);
			const lowSum = (lowFirst % 2 ** 32) + (lowSecond % 2 ** 32);
			own[1] = lowSum;
			own[0] = first + second + Math.floor(lowSum / 2 ** 32);
		}
		for (let i = 0; i < 16; i += 2) {
			const low = (state[i + 1] >>> 0) + (own[i + 1] >>> 0);
			state[i + 1] = low;
			state[i] += own[i] + Math.floor(low / 2 ** 32);
		}
	}
};

/** @type {Algorithm} */
const sha384 = { ...sha512, length: 48, start: SQUARE_ROOTS.slice(16) };

// Which word each step of RIPEMD-160's two lines takes, and how far it turns.
const LINE_WORDS = [
	[
		0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6,
		15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13,
		11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9,
		7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13
	],
	[
		5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5,
		10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10,
		0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10,
		4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11
	]
];
const LINE_TURNS = [
	[
		11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9,
		7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13,
		6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9,
		15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6
	],
	[
		8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8,
		9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14,
		13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5,
		12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11
	]
];
const LINE_SUMS = [
	[0, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e],
	[0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0]
];

/** @type {((b: number, c: number, d: number) => number)[]} */
const LINE_MIXES = [
	(b, c, d) => b ^ c ^ d,
	(b, c, d) => (b & c) | (~b & d),
	(b, c, d) => (b | ~c) ^ d,
	(b, c, d) => (b & d) | (c & ~d),
	(b, c, d) => b ^ (c | ~d)
];

/** @type {Algorithm} */
const ripemd160 = {
	isLittle: true,
	start: sha1.start,
	mix(state, words) {
		const [left, right] = [0, 1].map((line) => {
			let [a, b, c, d, e] = state;
			for (let i = 0; i < 80; i++) {
				const round = Math.floor(i / 16);
				const mix = LINE_MIXES[line === 0 ? round : 4 - round];
				const sum =
					(rotate(
						(a +
							mix(b, c, d) +
							words[LINE_WORDS[line][i]] +
							LINE_SUMS[line][round]) |
							0,
						LINE_TURNS[line][i]
					) +
						e) |
					0;
				a = e;
				e = d;
				d = rotate(c, 10);
				c = b;
				b = sum;
			}
			return [a, b, c, d, e];
		});
		const before = [...state];
		for (let i = 0; i < 5; i++) {
			state[i] = before[(i + 1) % 5] + left[(i + 2) % 5] + right[(i + 3) % 5];
		}
	}
};

/** @type {Record<string, Algorithm>} */
const ALGORITHMS = {
	md5,
	ripemd160,
	sha1,
	sha224,
	sha256,
	sha384,
	sha512
};
/** @type {Record<string, string>} */
const OTHER_NAMES = { rmd160: "ripemd160", ripemd: "ripemd160" };

/**
 * @param {string} name a hash's name, any case
 * @returns {Algorithm | undefined} the hash
 */
const algorithmOf = (name) => {
	const plain = name.toLowerCase().replace(/^rsa-/, "").replace("-", "");
	const known = OTHER_NAMES[plain] || plain;
	return Object.prototype.hasOwnProperty.call(ALGORITHMS, known)
		? ALGORITHMS[known]
		: undefined;
};

/**
 * @param {string} name the hash
 * @returns {Error} the error saying that there is none of it
 */
const missingHash = (name) => {
	if (/^(?:rsa-)?md4/i.test(name)) {
		// As packages expect that bring one of their own.
		const error = makeError(
			Error,
			"ERR_OSSL_EVP_UNSUPPORTED",
			"error:0308010C:digital envelope routines::unsupported"
		);
		return error;
	}
	return new Error(
		`Digest method not supported: the dynamic mode has ${Object.keys(ALGORITHMS).join(", ")}, not ${name}`
	);
};

/**
 * @param {unknown} data what is hashed
 * @param {string=} encoding its encoding, when it is a text
 * @param {string=} name what the argument is called
 * @returns {Uint8Array} its bytes
 */
const bytesOf = (data, encoding, name = "data") => {
	if (typeof data === "string") {
		return Buffer.from(data, encoding === "buffer" ? undefined : encoding);
	}
	if (ArrayBuffer.isView(data)) {
		return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
	}
	if (name !== "data" && data instanceof ArrayBuffer) {
		return new Uint8Array(data);
	}
	throw wrongType(name, ["string", "Buffer", "TypedArray", "DataView"], data);
};

/**
 * A hash on its way, of bytes alone.
 */
class Digest {
	/**
	 * @param {Algorithm} algorithm which
	 */
	constructor(algorithm) {
		this.algorithm = algorithm;
		this.block = algorithm.block || 64;
		this.state = Int32Array.from(algorithm.start, (word) => word | 0);
		this.rest = new Uint8Array(0);
		this.length = 0;
	}

	/**
	 * @returns {Digest} another one, as far as this
	 */
	copy() {
		const made = new Digest(this.algorithm);
		made.state = Int32Array.from(this.state);
		made.rest = this.rest;
		made.length = this.length;
		return made;
	}

	/**
	 * @param {Uint8Array} bytes whole blocks of the content
	 * @returns {void}
	 */
	mix(bytes) {
		const { algorithm, block } = this;
		const { isLittle, mix } = algorithm;
		const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
		const words = new Int32Array(block / 4);
		for (let at = 0; at < bytes.length; at += block) {
			for (let i = 0; i < words.length; i++) {
				words[i] = view.getInt32(at + i * 4, isLittle);
			}
			mix(this.state, words);
		}
	}

	/**
	 * @param {Uint8Array} added more of the content
	 * @returns {Digest} itself
	 */
	add(added) {
		this.length += added.length;
		const bytes =
			this.rest.length === 0 ? added : Buffer.concat([this.rest, added]);
		const end = bytes.length - (bytes.length % this.block);
		this.mix(bytes.subarray(0, end));
		this.rest = bytes.slice(end);
		return this;
	}

	/**
	 * @returns {Buffer} the hash
	 */
	end() {
		const { block, rest, state } = this;
		const { isLittle, length: size = state.length * 4 } = this.algorithm;
		// What says how long the content is has an eighth of a block.
		const last = new Uint8Array(
			rest.length < block - block / 8 ? block : block * 2
		);
		last.set(rest);
		last[rest.length] = 128;
		const view = new DataView(last.buffer);
		const low = (this.length % 2 ** 29) * 8;
		const high = Math.floor(this.length / 2 ** 29);
		view.setUint32(last.length - 8, isLittle ? low : high, isLittle);
		view.setUint32(last.length - 4, isLittle ? high : low, isLittle);
		this.mix(last);
		const digest = Buffer.alloc(state.length * 4);
		const words = new DataView(digest.buffer);
		for (const [i, word] of state.entries()) {
			words.setInt32(i * 4, word, isLittle);
		}
		return digest.subarray(0, size);
	}
}

/**
 * @param {Algorithm} algorithm a hash
 * @param {Uint8Array} key a key
 * @returns {{ inner: Digest, outer: Digest }} the two hashes of a code made with it, each past the key
 */
const keyed = (algorithm, key) => {
	const { block = 64 } = algorithm;
	const short = key.length > block ? new Digest(algorithm).add(key).end() : key;
	const [inner, outer] = [0x36, 0x5c].map((mask) => {
		const bytes = new Uint8Array(block).fill(mask);
		for (let i = 0; i < short.length; i++) bytes[i] ^= short[i];
		return new Digest(algorithm).add(bytes);
	});
	return { inner, outer };
};

const STATE = Symbol("kState");
const FINALIZE = Symbol("kFinalize");
const DIGESTED = "ERR_CRYPTO_HASH_FINALIZED";

/**
 * Makes `Hash` or `Hmac`, streams that are written to and give what they made
 * once they end.
 * @param {string} name the class
 * @returns {Function} it
 */
const hashClass = (name) => {
	const { Transform } = require("./stream-duplex");

	const Class = function (
		/** @type {Digest} */ digest,
		/** @type {() => Buffer} */ finalize,
		/** @type {object=} */ options
	) {
		this[STATE] = digest;
		this[FINALIZE] = finalize;
		Reflect.apply(Transform, this, [options]);
	};
	Object.defineProperty(Class, "name", { value: name });
	Object.setPrototypeOf(Class.prototype, Transform.prototype);
	Object.setPrototypeOf(Class, Transform);
	Object.assign(Class.prototype, {
		_transform(chunk, encoding, callback) {
			this[STATE].add(bytesOf(chunk, encoding));
			callback();
		},
		_flush(callback) {
			this.push(this[FINALIZE]());
			callback();
		},
		update(data, encoding) {
			if (this[STATE] === null) {
				throw makeError(Error, DIGESTED, "Digest already called");
			}
			this[STATE].add(bytesOf(data, encoding));
			return this;
		},
		digest(encoding) {
			if (this[STATE] === null) {
				// A second code of a key is empty, as it is in Node.js.
				if (name === "Hmac") {
					return encoding && encoding !== "buffer" ? "" : Buffer.alloc(0);
				}
				throw makeError(Error, DIGESTED, "Digest already called");
			}
			const digest = this[FINALIZE]();
			this[STATE] = null;
			return encoding && encoding !== "buffer"
				? digest.toString(encoding)
				: digest;
		}
	});
	return Class;
};

const Hash = hashClass("Hash");
Hash.prototype.copy = function (options) {
	if (this[STATE] === null) {
		throw makeError(Error, DIGESTED, "Digest already called");
	}
	return newHash(this[STATE].copy(), options);
};
const Hmac = hashClass("Hmac");
delete Hmac.prototype.copy;

/**
 * @param {Digest} digest a hash on its way
 * @param {object=} options the stream's options
 * @returns {object} the stream that goes on with it
 */
const newHash = (digest, options) =>
	new Hash(digest, () => digest.end(), options);

/**
 * @param {string} name a hash's name, any case
 * @param {object=} options the options of the stream it is too
 * @returns {object} it, of nothing yet
 */
const createHash = (name, options) => {
	checkString(name, "algorithm");
	const algorithm = algorithmOf(name);
	if (algorithm === undefined) throw missingHash(name);
	return newHash(new Digest(algorithm), options);
};

/**
 * @param {string} name a hash's name
 * @returns {Algorithm} the hash; throws when there is none
 */
const digestOf = (name) => {
	const algorithm = algorithmOf(name);
	if (algorithm !== undefined) return algorithm;
	throw makeError(
		TypeError,
		"ERR_CRYPTO_INVALID_DIGEST",
		`Invalid digest: ${name}`
	);
};

const createHmac = (
	/** @type {string} */ name,
	/** @type {unknown} */ key,
	/** @type {object=} */ options
) => {
	checkString(name, "hmac");
	if (key === undefined || key === null) {
		throw wrongType(
			"key",
			[
				"ArrayBuffer",
				"Buffer",
				"TypedArray",
				"DataView",
				"string",
				"KeyObject",
				"CryptoKey"
			],
			key
		);
	}
	const bytes = bytesOf(key, options && options.encoding, "key");
	const { inner, outer } = keyed(digestOf(name), bytes);
	return new Hmac(inner, () => outer.add(inner.end()).end(), options);
};

/**
 * @param {unknown} password what the key is made of
 * @param {unknown} salt what makes it another one each time
 * @param {number} iterations how often it is hashed
 * @param {number} length how long the key is
 * @param {string} name the hash
 * @returns {Buffer} the key
 */
const pbkdf2Sync = (password, salt, iterations, length, name) => {
	checkString(name, "digest");
	const bytes = bytesOf(password, undefined, "password");
	const start = bytesOf(salt, undefined, "salt");
	for (const [value, what, least] of [
		[iterations, "iterations", 1],
		[length, "keylen", 0]
	]) {
		if (typeof value !== "number") throw wrongType(what, "number", value);
		if (!Number.isInteger(value) || value < least || value > 2147483647) {
			throw outOfRange(what, `>= ${least} && <= 2147483647`, value);
		}
	}
	const { inner, outer } = keyed(digestOf(name), bytes);
	const code = (/** @type {Uint8Array} */ data) =>
		outer.copy().add(inner.copy().add(data).end()).end();
	/** @type {Buffer[]} */
	const parts = [];
	for (let made = 0, i = 1; made < length; i++) {
		const number = Buffer.alloc(4);
		number.writeUInt32BE(i);
		let next = code(Buffer.concat([start, number]));
		const part = Buffer.from(next);
		for (let round = 1; round < iterations; round++) {
			next = code(next);
			for (let at = 0; at < part.length; at++) part[at] ^= next[at];
		}
		parts.push(part);
		made += part.length;
	}
	return Buffer.from(Buffer.concat(parts).subarray(0, length));
};

module.exports = {
	Hash,
	Hmac,
	createHash,
	createHmac,
	getHashes: () => Object.keys(ALGORITHMS),
	hash: (
		/** @type {string} */ name,
		/** @type {unknown} */ data,
		/** @type {string=} */ encoding = "hex"
	) => createHash(name).update(data).digest(encoding),
	pbkdf2(/** @type {unknown[]} */ ...args) {
		const callback = args.pop();
		checkFunction(callback, "callback");
		const key = pbkdf2Sync(...args);
		setImmediate(() => {
			callback(null, key);
		});
	},
	pbkdf2Sync
};
