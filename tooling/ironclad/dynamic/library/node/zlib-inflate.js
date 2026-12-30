/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Reads the data of DEFLATE (RFC 1951) with the header of zlib or gzip around
 * it, as its bytes come.
 */

const { adler32, crc32 } = require("./zlib-checksums");

const RAW = 0;
const ZLIB = 1;
const GZIP = 2;
// What the first two bytes say: gzip, or zlib.
const EITHER = 3;

// The least length of each of its codes and how many bits follow that, then
// the same for distances.
const LENGTHS = [
	3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67,
	83, 99, 115, 131, 163, 195, 227, 258
];
const LENGTH_BITS = [
	0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5,
	5, 5, 0
];
const DISTANCES = [
	1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769,
	1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577
];
const DISTANCE_BITS = [
	0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11,
	11, 12, 12, 13, 13
];
// The order the lengths of the codes for lengths come in.
const ORDER = [
	16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15
];

const WINDOW = 32768;
// Thrown where the bytes given so far end, to go on from the last whole step.
const MORE = { isMore: true };

/**
 * A code: how many symbols each length has, and the symbols in order.
 * @typedef {object} Code
 * @property {Uint16Array} counts how many codes there are of each length
 * @property {Uint16Array} symbols the symbols, by the length of their code
 * @property {Uint16Array} table by the next nine bits, `symbol << 4 | length`, `0` for a longer code
 */

const TABLE_BITS = 9;

/**
 * @param {Uint8Array} lengths the length of each symbol's code, `0` for none
 * @param {string} name what a wrong one is called
 * @param {boolean} mayMiss whether one code alone may leave others out
 * @returns {Code} the code
 */
const codeOf = (lengths, name, mayMiss) => {
	const counts = new Uint16Array(16);
	for (let i = 0; i < lengths.length; i++) counts[lengths[i]]++;
	let left = 1;
	for (let i = 1; i < 16; i++) {
		left = left * 2 - counts[i];
		if (left < 0) throw wrongData(`invalid ${name} set`);
	}
	const used = lengths.length - counts[0];
	if (
		left > 0 &&
		!(mayMiss && (used === 0 || (used === 1 && counts[1] === 1)))
	) {
		throw wrongData(`invalid ${name} set`);
	}
	const offsets = new Uint16Array(17);
	const next = new Uint16Array(17);
	for (let i = 1; i < 16; i++) {
		offsets[i + 1] = offsets[i] + counts[i];
		next[i + 1] = (next[i] + counts[i]) << 1;
	}
	const symbols = new Uint16Array(used);
	const table = new Uint16Array(1 << TABLE_BITS);
	for (let i = 0; i < lengths.length; i++) {
		const length = lengths[i];
		if (length === 0) continue;
		symbols[offsets[length]++] = i;
		let code = next[length]++;
		if (length > TABLE_BITS) continue;
		// The bits of a code come highest first, those of the table lowest first.
		let turned = 0;
		for (let bit = 0; bit < length; bit++) {
			turned = (turned << 1) | (code & 1);
			code >>= 1;
		}
		for (let at = turned; at < table.length; at += 1 << length) {
			table[at] = (i << 4) | length;
		}
	}
	counts[0] = 0;
	return { counts, symbols, table };
};

/**
 * @param {string} message what is wrong
 * @param {number=} errno the number of that error of zlib
 * @param {string=} code its name
 * @returns {Error} the error
 */
const wrongData = (message, errno = -3, code = "Z_DATA_ERROR") => {
	const error = new Error(message);
	error.errno = errno;
	error.code = code;
	return error;
};

/** @type {{ literals: Code, distances: Code } | undefined} */
let fixed;

/**
 * @returns {{ literals: Code, distances: Code }} the codes of a block that brings none
 */
const fixedCodes = () => {
	if (fixed === undefined) {
		const lengths = new Uint8Array(288).fill(8);
		lengths.fill(9, 144, 256).fill(7, 256, 280);
		fixed = {
			literals: codeOf(lengths, "literal/lengths", false),
			distances: codeOf(new Uint8Array(32).fill(5), "distances", false)
		};
	}
	return fixed;
};

const HEADER = 0;
const BLOCK = 1;
const STORED = 2;
const CODES = 3;
const TRAILER = 4;
const DONE = 5;

class Inflater {
	/**
	 * @param {number} format what is around the data: `RAW`, `ZLIB`, `GZIP` or `EITHER`
	 * @param {number} windowBits how far back the data may point, `0` for what it says
	 * @param {Uint8Array | undefined} dictionary what comes before the data
	 */
	constructor(format, windowBits, dictionary) {
		this.format = format;
		this.windowBits = windowBits;
		this.dictionary = dictionary;
		// The bytes given and not read yet.
		this.input = new Uint8Array(0);
		this.at = 0;
		this.bits = 0;
		this.bitCount = 0;
		// The bytes made: the last ones stay, for what points back to them.
		this.output = new Uint8Array(65536);
		this.length = 0;
		this.given = 0;
		this.reset();
		if (format === RAW && dictionary !== undefined) this.preset(dictionary);
	}

	/**
	 * Waits for the start of new data.
	 * @returns {void}
	 */
	reset() {
		this.state = HEADER;
		this.isGzip = this.format === GZIP;
		this.isLast = false;
		this.stored = 0;
		this.checksum = 0;
		this.total = 0;
		this.farthest = this.length;
		/** @type {{ literals: Code, distances: Code } | undefined} */
		this.codes = undefined;
	}

	/**
	 * @param {Uint8Array} dictionary what comes before the data
	 * @returns {void}
	 */
	preset(dictionary) {
		const part = dictionary.subarray(Math.max(0, dictionary.length - WINDOW));
		this.room(part.length);
		this.output.set(part, this.length);
		this.length += part.length;
		this.given = this.length;
	}

	/**
	 * @param {number} count how many more bytes are made
	 * @returns {void}
	 */
	room(count) {
		if (this.length + count <= this.output.length) return;
		const larger = new Uint8Array((this.length + count) * 2);
		larger.set(this.output.subarray(0, this.length));
		this.output = larger;
	}

	/**
	 * @param {number} count how many bits
	 * @returns {number} the next ones
	 */
	take(count) {
		while (this.bitCount < count) {
			if (this.at === this.input.length) throw MORE;
			this.bits |= this.input[this.at++] << this.bitCount;
			this.bitCount += 8;
		}
		const value = this.bits & ((1 << count) - 1);
		this.bits >>>= count;
		this.bitCount -= count;
		return value;
	}

	/**
	 * Goes on at the next whole byte.
	 * @returns {void}
	 */
	align() {
		this.bits >>>= this.bitCount & 7;
		this.bitCount -= this.bitCount & 7;
	}

	/**
	 * @param {number} count how many bytes, at most four
	 * @param {boolean} isBig whether the highest comes first
	 * @returns {number} the number they are
	 */
	number(count, isBig) {
		let value = 0;
		for (let i = 0; i < count; i++) {
			const byte = this.take(8);
			value = isBig ? value * 256 + byte : value + byte * 2 ** (8 * i);
		}
		return value;
	}

	/**
	 * @param {Code} code a code
	 * @param {string} name what a wrong one is called
	 * @returns {number} the next symbol
	 */
	symbol(code, name) {
		while (this.bitCount < TABLE_BITS && this.at < this.input.length) {
			this.bits |= this.input[this.at++] << this.bitCount;
			this.bitCount += 8;
		}
		const found = code.table[this.bits & ((1 << TABLE_BITS) - 1)];
		const length = found & 15;
		if (length !== 0 && length <= this.bitCount) {
			this.bits >>>= length;
			this.bitCount -= length;
			return found >> 4;
		}
		let value = 0;
		let first = 0;
		let index = 0;
		for (let i = 1; i < 16; i++) {
			value |= this.take(1);
			const count = code.counts[i];
			if (value - count < first) return code.symbols[index + value - first];
			index += count;
			first = (first + count) << 1;
			value <<= 1;
		}
		throw wrongData(`invalid ${name} code`);
	}

	/**
	 * Reads what is before the data.
	 * @returns {void}
	 */
	header() {
		const { format } = this;
		if (format === RAW) {
			this.state = BLOCK;
			return;
		}
		const first = this.take(8);
		const second = this.take(8);
		const isGzip = first === 31 && second === 139;
		if (format !== ZLIB && isGzip) {
			this.isGzip = true;
			this.gzipHeader();
			return;
		}
		this.isGzip = false;
		if (format === GZIP || (first * 256 + second) % 31 !== 0) {
			throw wrongData("incorrect header check");
		}
		if ((first & 15) !== 8) throw wrongData("unknown compression method");
		const size = (first >> 4) + 8;
		if (size > (this.windowBits || 15)) {
			throw wrongData("invalid window size");
		}
		this.checksum = 1;
		if ((second & 32) !== 0) {
			const wanted = this.number(4, true);
			if (this.dictionary === undefined) {
				throw wrongData("Missing dictionary", 2, "Z_NEED_DICT");
			}
			if (adler32(1, this.dictionary, 0, this.dictionary.length) !== wanted) {
				throw wrongData("Bad dictionary");
			}
			this.preset(this.dictionary);
		}
		this.state = BLOCK;
	}

	/**
	 * @returns {void}
	 */
	gzipHeader() {
		if (this.take(8) !== 8) throw wrongData("unknown compression method");
		const flags = this.take(8);
		if ((flags & 0xe0) !== 0) throw wrongData("unknown header flags set");
		for (let i = 0; i < 6; i++) this.take(8);
		if ((flags & 4) !== 0) {
			for (let left = this.number(2, false); left > 0; left--) this.take(8);
		}
		for (const flag of [8, 16]) {
			if ((flags & flag) !== 0) while (this.take(8) !== 0);
		}
		if ((flags & 2) !== 0) {
			const read = this.input.subarray(0, this.at);
			const sum = crc32(0, read, 0, read.length) & 0xffff;
			if (this.number(2, false) !== sum) throw wrongData("header crc mismatch");
		}
		this.checksum = 0;
		this.state = BLOCK;
	}

	/**
	 * Reads the start of a block.
	 * @returns {void}
	 */
	block() {
		if (this.isLast) {
			this.align();
			this.state = TRAILER;
			return;
		}
		const isLast = this.take(1) === 1;
		const type = this.take(2);
		if (type === 0) {
			this.align();
			const length = this.number(2, false);
			if ((length ^ 0xffff) !== this.number(2, false)) {
				throw wrongData("invalid stored block lengths");
			}
			this.stored = length;
			this.state = STORED;
		} else if (type === 1) {
			this.codes = fixedCodes();
			this.state = CODES;
		} else if (type === 2) {
			this.codes = this.ownCodes();
			this.state = CODES;
		} else {
			throw wrongData("invalid block type");
		}
		this.isLast = isLast;
	}

	/**
	 * @returns {{ literals: Code, distances: Code }} the codes a block brings
	 */
	ownCodes() {
		const literalCount = this.take(5) + 257;
		const distanceCount = this.take(5) + 1;
		const count = this.take(4) + 4;
		if (literalCount > 286 || distanceCount > 30) {
			throw wrongData("too many length or distance symbols");
		}
		const first = new Uint8Array(19);
		for (let i = 0; i < count; i++) first[ORDER[i]] = this.take(3);
		const code = codeOf(first, "code lengths", false);
		const lengths = new Uint8Array(literalCount + distanceCount);
		let at = 0;
		while (at < lengths.length) {
			const symbol = this.symbol(code, "code lengths");
			if (symbol < 16) {
				lengths[at++] = symbol;
				continue;
			}
			if (symbol === 16 && at === 0) {
				throw wrongData("invalid bit length repeat");
			}
			const length = symbol === 16 ? lengths[at - 1] : 0;
			const times =
				symbol === 16
					? 3 + this.take(2)
					: symbol === 17
						? 3 + this.take(3)
						: 11 + this.take(7);
			if (at + times > lengths.length) {
				throw wrongData("invalid bit length repeat");
			}
			lengths.fill(length, at, (at += times));
		}
		if (lengths[256] === 0) {
			throw wrongData("invalid code -- missing end-of-block");
		}
		return {
			literals: codeOf(
				lengths.subarray(0, literalCount),
				"literal/lengths",
				true
			),
			distances: codeOf(lengths.subarray(literalCount), "distances", true)
		};
	}

	/**
	 * Reads one literal, or one copy of what came before.
	 * @returns {void}
	 */
	copy() {
		const { literals, distances } = this.codes;
		const symbol = this.symbol(literals, "literal/length");
		if (symbol < 256) {
			if (this.length === this.output.length) this.room(1);
			this.output[this.length++] = symbol;
			return;
		}
		if (symbol === 256) {
			this.state = BLOCK;
			return;
		}
		if (symbol > 285) throw wrongData("invalid literal/length code");
		const length = LENGTHS[symbol - 257] + this.take(LENGTH_BITS[symbol - 257]);
		const from = this.symbol(distances, "distance");
		if (from > 29) throw wrongData("invalid distance code");
		const distance = DISTANCES[from] + this.take(DISTANCE_BITS[from]);
		if (distance > this.length - this.start) {
			throw wrongData("invalid distance too far back");
		}
		this.room(length);
		const { output } = this;
		let { length: at } = this;
		if (distance >= length) {
			output.copyWithin(at, at - distance, at - distance + length);
			this.length = at + length;
			return;
		}
		// What it copies may be what it just made.
		for (let i = 0; i < length; i++, at++) output[at] = output[at - distance];
		this.length = at;
	}

	/**
	 * Counts and checks what was made since the last time.
	 * @returns {void}
	 */
	check() {
		const { farthest, length, output } = this;
		this.total += length - farthest;
		if (this.format !== RAW) {
			this.checksum = (this.isGzip ? crc32 : adler32)(
				this.checksum,
				output,
				farthest,
				length
			);
		}
		this.farthest = length;
	}

	/**
	 * Reads what is after the data.
	 * @returns {void}
	 */
	trailer() {
		this.check();
		if (this.format !== RAW) {
			if (this.number(4, !this.isGzip) !== this.checksum) {
				throw wrongData("incorrect data check");
			}
			if (this.isGzip && this.number(4, false) !== this.total % 2 ** 32) {
				throw wrongData("incorrect length check");
			}
		}
		// What was read ahead of the end goes back.
		this.at -= this.bitCount >> 3;
		this.bits = 0;
		this.bitCount = 0;
		this.state = DONE;
	}

	/**
	 * @returns {void}
	 */
	step() {
		const { state } = this;
		if (state === HEADER) {
			this.start = this.length;
			this.farthest = this.length;
			this.header();
			if (this.format === RAW && this.dictionary !== undefined) this.start = 0;
			else if (this.dictionary !== undefined) this.farthest = this.length;
		} else if (state === BLOCK) {
			this.block();
		} else if (state === CODES) {
			this.copy();
		} else if (state === STORED) {
			if (this.stored === 0) {
				this.state = BLOCK;
				return;
			}
			// What was read ahead goes back first.
			this.at -= this.bitCount >> 3;
			this.bits = 0;
			this.bitCount = 0;
			const count = Math.min(this.stored, this.input.length - this.at);
			if (count === 0) throw MORE;
			this.room(count);
			this.output.set(
				this.input.subarray(this.at, this.at + count),
				this.length
			);
			this.length += count;
			this.at += count;
			this.stored -= count;
		} else {
			this.trailer();
		}
	}

	/**
	 * @param {Uint8Array} bytes more of the data
	 * @returns {{ output: Uint8Array, isDone: boolean, rest: Uint8Array }} what it makes, whether that is all, and the bytes after the end
	 */
	push(bytes) {
		if (this.at === this.input.length) {
			this.input = bytes;
		} else {
			const both = new Uint8Array(this.input.length - this.at + bytes.length);
			both.set(this.input.subarray(this.at));
			both.set(bytes, this.input.length - this.at);
			this.input = both;
		}
		this.at = 0;
		while (this.state !== DONE) {
			const { at, bits, bitCount, isLast } = this;
			try {
				this.step();
			} catch (error) {
				if (error !== MORE) throw error;
				// The step begins anew once there is more.
				this.at = at;
				this.bits = bits;
				this.bitCount = bitCount;
				this.isLast = isLast;
				break;
			}
		}
		this.check();
		const output = this.output.slice(this.given, this.length);
		if (this.length > 4 * WINDOW) {
			const from = this.length - WINDOW;
			this.output.copyWithin(0, from, this.length);
			this.start = Math.max(0, this.start - from);
			this.length = WINDOW;
			this.farthest = WINDOW;
		}
		this.given = this.length;
		const isDone = this.state === DONE;
		const rest = this.input.subarray(this.at);
		if (isDone) {
			this.input = rest.subarray(0, 0);
			this.at = 0;
		}
		return { output, isDone, rest: isDone ? rest : rest.subarray(0, 0) };
	}
}

module.exports = { EITHER, GZIP, Inflater, RAW, ZLIB, wrongData };
