/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// The size deflate gives a short text, counted without compressing it: zlib's
// own answer differs between processors, which would change what a build prints.

// The longest text it takes, as `SETTLED_LENGTH` of the printer has it.
const MAX_LENGTH = 1500;

const HASH_BITS = 12;
// zlib as Node.js builds it finds no repeat shorter than this.
const MIN_MATCH = 4;
const MAX_MATCH = 258;
const END_OF_BLOCK = 256;
const LITERAL_CODES = 286;
const DISTANCE_CODES = 30;
const LENGTH_CODES = 19;
// The order a block lists the lengths of its length codes in.
const LENGTH_CODE_ORDER = [
	16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15
];

// By length of a repeat, its code past `END_OF_BLOCK` and that code's extra bits.
const lengthCodes = new Uint8Array(MAX_MATCH + 1);
const lengthExtraBits = new Uint8Array(MAX_MATCH + 1);
for (let length = 3, code = 0, next = 4; length <= MAX_MATCH; length++) {
	if (length === next) {
		code++;
		next += code < 8 ? 1 : 1 << ((code >> 2) - 1);
	}
	const last = length === MAX_MATCH;
	lengthCodes[length] = last ? 28 : code;
	lengthExtraBits[length] = last || code < 8 ? 0 : (code >> 2) - 1;
}

const codes = new Uint16Array(MAX_LENGTH);
const previous = new Int32Array(MAX_LENGTH);
const heads = new Int32Array(1 << HASH_BITS);
// The run each head was set in, so that none is cleared between runs.
const headRuns = new Int32Array(1 << HASH_BITS);
let run = 0;

const literals = new Uint32Array(LITERAL_CODES);
const distances = new Uint32Array(DISTANCE_CODES);
const literalLengths = new Uint8Array(LITERAL_CODES);
const distanceLengths = new Uint8Array(DISTANCE_CODES);
const lengthCounts = new Uint32Array(LENGTH_CODES);
const lengthLengths = new Uint8Array(LENGTH_CODES);

const weights = new Float64Array(2 * LITERAL_CODES);
const parents = new Int32Array(2 * LITERAL_CODES);
const depths = new Uint8Array(2 * LITERAL_CODES);
const symbols = new Float64Array(LITERAL_CODES);

/**
 * @param {Uint32Array} counts by symbol, how often it stands
 * @param {Uint8Array} lengths by symbol, the length of its Huffman code, filled here
 * @returns {number} how many bits the symbols take
 */
const huffmanBits = (counts, lengths) => {
	let count = 0;
	lengths.fill(0);
	for (let i = 0; i < counts.length; i++) {
		if (counts[i] !== 0) symbols[count++] = counts[i] * 512 + i;
	}
	const sorted = symbols.subarray(0, count).sort();
	if (count < 2) {
		// zlib lists two codes even where it writes fewer.
		const only = count === 0 ? 0 : sorted[0] % 512;
		lengths[only] = 1;
		lengths[only === 0 ? 1 : 0] = 1;
		return count === 0 ? 0 : Math.floor(sorted[0] / 512);
	}
	for (let i = 0; i < count; i++) weights[i] = Math.floor(sorted[i] / 512);
	let leaf = 0;
	let inner = count;
	const root = 2 * count - 2;
	for (let made = count; made <= root; made++) {
		let weight = 0;
		for (let side = 0; side < 2; side++) {
			const lightest =
				leaf < count && (inner >= made || weights[leaf] <= weights[inner])
					? leaf++
					: inner++;
			weight += weights[lightest];
			parents[lightest] = made;
		}
		weights[made] = weight;
	}
	depths[root] = 0;
	let bits = 0;
	for (let i = root - 1; i >= 0; i--) {
		depths[i] = depths[parents[i]] + 1;
		if (i < count) {
			lengths[sorted[i] % 512] = depths[i];
			bits += depths[i] * weights[i];
		}
	}
	return bits;
};

/**
 * Counts the codes a block lists its code lengths by.
 * @param {Uint8Array} lengths the code lengths
 * @param {number} least how many it lists at least
 * @returns {number} the extra bits those codes take
 */
const countLengths = (lengths, least) => {
	let count = lengths.length;
	while (count > least && lengths[count - 1] === 0) count--;
	let bits = 0;
	for (let i = 0; i < count;) {
		const length = lengths[i];
		let end = i + 1;
		while (end < count && lengths[end] === length) end++;
		let left = end - i;
		i = end;
		if (length === 0) {
			while (left >= 11) {
				lengthCounts[18]++;
				bits += 7;
				left -= Math.min(left, 138);
			}
			if (left >= 3) {
				lengthCounts[17]++;
				bits += 3;
				left = 0;
			}
		} else {
			lengthCounts[length]++;
			left--;
			while (left >= 3) {
				lengthCounts[16]++;
				bits += 2;
				left -= Math.min(left, 6);
			}
		}
		lengthCounts[length] += left;
	}
	return bits;
};

/**
 * @param {number} at a place in the text
 * @param {number} length the text's length
 * @returns {number} the last place before it the next characters may stand at too, -1 for none
 */
const insert = (at, length) => {
	if (at + MIN_MATCH > length) return -1;
	const hash =
		Math.imul(
			codes[at] |
				(codes[at + 1] << 8) |
				(codes[at + 2] << 16) |
				(codes[at + 3] << 24),
			0x9e3779b1
		) >>>
		(32 - HASH_BITS);
	const before = headRuns[hash] === run ? heads[hash] : -1;
	headRuns[hash] = run;
	heads[hash] = at;
	previous[at] = before;
	return before;
};

/**
 * @param {string} text a text of at most `MAX_LENGTH` characters
 * @returns {number} how many bytes deflate gives it
 */
const deflatedSize = (text) => {
	const { length } = text;
	run++;
	literals.fill(0);
	distances.fill(0);
	for (let i = 0; i < length; i++) codes[i] = text.charCodeAt(i) & 255;
	let extraBits = 0;
	let repeats = 0;
	// A repeat waits for the next place, whose longer one is taken over it.
	let heldLength = MIN_MATCH - 1;
	let heldDistance = 0;
	let holds = false;
	for (let at = 0; at < length; at++) {
		const longest = Math.min(MAX_MATCH, length - at);
		let best = heldLength;
		let distance = 0;
		for (
			let from = insert(at, length);
			// zlib takes the text's first place for none.
			from > 0 && best < longest;
			from = previous[from]
		) {
			if (codes[from + best] !== codes[at + best]) continue;
			let same = 0;
			while (same < longest && codes[from + same] === codes[at + same]) same++;
			if (same > best) {
				best = same;
				distance = at - from;
			}
		}
		if (heldDistance !== 0 && distance === 0) {
			literals[END_OF_BLOCK + 1 + lengthCodes[heldLength]]++;
			extraBits += lengthExtraBits[heldLength];
			const past = heldDistance - 1;
			const high = past < 4 ? 0 : 31 - Math.clz32(past);
			distances[past < 4 ? past : 2 * high + ((past >> (high - 1)) & 1)]++;
			if (past >= 4) extraBits += high - 1;
			repeats++;
			const end = at - 1 + heldLength;
			while (++at < end) insert(at, length);
			at--;
			holds = false;
			heldLength = MIN_MATCH - 1;
			heldDistance = 0;
		} else {
			if (holds) literals[codes[at - 1]]++;
			holds = true;
			heldLength = distance === 0 ? MIN_MATCH - 1 : best;
			heldDistance = distance;
		}
	}
	if (holds) literals[codes[length - 1]]++;
	literals[END_OF_BLOCK] = 1;
	// A block of fixed codes, or one listing codes of its own.
	let fixed = 5 * repeats;
	for (let i = 0; i < LITERAL_CODES; i++) {
		fixed += literals[i] * (i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
	}
	lengthCounts.fill(0);
	let own =
		14 +
		huffmanBits(literals, literalLengths) +
		huffmanBits(distances, distanceLengths);
	own += countLengths(literalLengths, 257) + countLengths(distanceLengths, 1);
	own += huffmanBits(lengthCounts, lengthLengths);
	let listed = LENGTH_CODES;
	while (listed > 4 && lengthLengths[LENGTH_CODE_ORDER[listed - 1]] === 0) {
		listed--;
	}
	own += 3 * listed;
	return Math.ceil((3 + Math.min(fixed, own) + extraBits) / 8);
};

module.exports = deflatedSize;
