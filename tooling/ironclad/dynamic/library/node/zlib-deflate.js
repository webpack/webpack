/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Writes the data of DEFLATE (RFC 1951) with the header of zlib or gzip around
 * it. The matches it finds and the blocks it makes of them follow zlib, as
 * Node.js has it, so that most data comes out the same.
 */

const { adler32, crc32 } = require("./zlib-checksums");
const { GZIP, RAW, ZLIB } = require("./zlib-inflate");

const NO_FLUSH = 0;
const PARTIAL_FLUSH = 1;
const FULL_FLUSH = 3;
const FINISH = 4;
const BLOCK_FLUSH = 5;

const FILTERED = 1;
const HUFFMAN_ONLY = 2;
const RUNS = 3;
const FIXED = 4;

const LEAST_MATCH = 3;
const MOST_MATCH = 258;
const LEAST_AHEAD = MOST_MATCH + LEAST_MATCH + 1;
// A match of three bytes further back costs more than the bytes.
const TOO_FAR = 4096;

/**
 * How much is tried at each level: from which length on fewer matches are, up
 * to which one a better match is looked for, which is good enough, how many are
 * tried, and whether one is looked for at all.
 * @type {[number, number, number, number, boolean][]}
 */
const LEVELS = [
	[0, 0, 0, 0, false],
	[4, 4, 8, 4, false],
	[4, 5, 16, 8, false],
	[4, 6, 32, 32, false],
	[4, 4, 16, 16, true],
	[8, 16, 32, 32, true],
	[8, 16, 128, 128, true],
	[8, 32, 128, 256, true],
	[32, 128, 258, 1024, true],
	[32, 258, 258, 4096, true]
];

const LENGTH_BITS = [
	0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5,
	5, 5, 0
];
const DISTANCE_BITS = [
	0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11,
	11, 12, 12, 13, 13
];
const ORDER = [
	16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15
];
const REPEAT_BITS = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7];

const LITERALS = 256;
const LITERAL_CODES = 286;
const DISTANCE_CODES = 30;
const END_OF_BLOCK = 256;

/**
 * The symbols of one kind of a block, and the code made for them.
 * @typedef {object} Tree
 * @property {Int32Array} counts how often each symbol comes
 * @property {Uint16Array} codes its code, the first bit lowest
 * @property {Uint8Array} lengths how long that is
 * @property {number[]} extra how many bits follow each symbol
 * @property {number} base the first symbol bits follow
 * @property {number} longest how long a code may be
 * @property {number} last the last symbol that has one
 */

/**
 * @param {number} size how many symbols there are
 * @param {number[]} extra how many bits follow each symbol
 * @param {number} base the first symbol bits follow
 * @param {number} longest how long a code may be
 * @returns {Tree} a tree without a code
 */
const newTree = (size, extra, base, longest) => ({
	counts: new Int32Array(size),
	codes: new Uint16Array(size),
	lengths: new Uint8Array(size),
	extra,
	base,
	longest,
	last: 0
});

/**
 * Gives each symbol its code, by the lengths.
 * @param {Tree} tree a tree with its lengths
 * @param {number} size how many symbols count
 * @returns {void}
 */
const assignCodes = ({ codes, lengths }, size) => {
	const counts = new Uint16Array(16);
	for (let i = 0; i < size; i++) counts[lengths[i]]++;
	counts[0] = 0;
	const next = new Uint16Array(16);
	let code = 0;
	for (let i = 1; i < 16; i++) {
		code = (code + counts[i - 1]) << 1;
		next[i] = code;
	}
	for (let i = 0; i < size; i++) {
		const length = lengths[i];
		if (length === 0) continue;
		let value = next[length]++;
		let turned = 0;
		for (let bit = 0; bit < length; bit++) {
			turned = (turned << 1) | (value & 1);
			value >>= 1;
		}
		codes[i] = turned;
	}
};

const rankOf = (/** @type {number} */ flush) =>
	flush === BLOCK_FLUSH ? 1 : flush * 2;

/** @type {{ literals: Tree, distances: Tree, lengthCodes: Uint8Array, lengthBases: number[], distanceCodes: Uint8Array, distanceBases: number[] } | undefined} */
let shared;

/**
 * @returns {{ literals: Tree, distances: Tree, lengthCodes: Uint8Array, lengthBases: number[], distanceCodes: Uint8Array, distanceBases: number[] }} the codes of a block that brings none, and the symbol of each length and distance
 */
const tablesOf = () => {
	if (shared !== undefined) return shared;
	const lengthCodes = new Uint8Array(256);
	const lengthBases = [];
	let length = 0;
	for (let code = 0; code < 28; code++) {
		lengthBases.push(length);
		for (let i = 0; i < 1 << LENGTH_BITS[code]; i++) {
			lengthCodes[length++] = code;
		}
	}
	// The longest has a code of its own.
	lengthCodes[255] = 28;
	lengthBases.push(0);
	// Distances up to 256, and above that by their higher bits.
	const distanceCodes = new Uint8Array(512);
	const distanceBases = [];
	let distance = 0;
	for (let code = 0; code < 16; code++) {
		distanceBases.push(distance);
		for (let i = 0; i < 1 << DISTANCE_BITS[code]; i++) {
			distanceCodes[distance++] = code;
		}
	}
	distance >>= 7;
	for (let code = 16; code < DISTANCE_CODES; code++) {
		distanceBases.push(distance << 7);
		for (let i = 0; i < 1 << (DISTANCE_BITS[code] - 7); i++) {
			distanceCodes[256 + distance++] = code;
		}
	}
	const literals = newTree(288, LENGTH_BITS, 257, 15);
	literals.lengths.fill(8).fill(9, 144, 256).fill(7, 256, 280);
	assignCodes(literals, 288);
	const distances = newTree(30, DISTANCE_BITS, 0, 15);
	distances.lengths.fill(5);
	assignCodes(distances, 30);
	shared = {
		literals,
		distances,
		lengthCodes,
		lengthBases,
		distanceCodes,
		distanceBases
	};
	return shared;
};

class Deflater {
	/**
	 * @param {number} format what is around the data: `RAW`, `ZLIB` or `GZIP`
	 * @param {number} level how hard it tries, `-1` for as usual
	 * @param {number} windowBits how far back a match may be
	 * @param {number} memoryLevel how much a block holds
	 * @param {number} strategy which matches are looked for
	 * @param {Uint8Array | undefined} dictionary what the reader has before the data
	 */
	constructor(format, level, windowBits, memoryLevel, strategy, dictionary) {
		this.format = format;
		this.level = level === -1 ? 6 : level;
		this.strategy = strategy;
		this.windowBits = Math.max(windowBits, 9);
		this.size = 1 << this.windowBits;
		this.dictionary = dictionary;
		this.tables = tablesOf();
		this.window = new Uint8Array(this.size * 2 + 8);
		this.previous = new Uint16Array(this.size);
		// Four bytes are told apart, as Node.js's zlib does: a shorter match is not looked for.
		this.head = new Uint16Array(1 << Math.max(memoryLevel + 7, 15));
		this.symbolCount = (1 << (memoryLevel + 6)) - 1;
		this.literals = newTree(LITERAL_CODES, LENGTH_BITS, 257, 15);
		this.distances = newTree(DISTANCE_CODES, DISTANCE_BITS, 0, 15);
		this.lengthsTree = newTree(19, REPEAT_BITS, 0, 7);
		// What a block holds: a distance, `0` for a literal, and the byte or the length.
		this.blockDistances = new Uint16Array(this.symbolCount + 1);
		this.blockValues = new Uint8Array(this.symbolCount + 1);
		this.output = new Uint8Array(1024);
		this.reset();
	}

	/**
	 * Starts anew.
	 * @returns {void}
	 */
	reset() {
		this.head.fill(0);
		this.start = 0;
		this.ahead = 0;
		this.blockStart = 0;
		this.inserted = 0;
		this.matchLength = LEAST_MATCH - 1;
		this.matchStart = 0;
		this.hasLiteral = false;
		this.length = 0;
		this.bits = 0;
		this.bitCount = 0;
		this.isStarted = false;
		this.isFinished = false;
		this.checksum = this.format === GZIP ? 0 : 1;
		this.total = 0;
		this.lastFlush = -2;
		this.input = new Uint8Array(0);
		this.at = 0;
		this.startBlock();
	}

	startBlock() {
		this.literals.counts.fill(0);
		this.distances.counts.fill(0);
		this.lengthsTree.counts.fill(0);
		this.literals.counts[END_OF_BLOCK] = 1;
		this.count = 0;
	}

	// Output

	/**
	 * @param {number} byte a byte
	 * @returns {void}
	 */
	putByte(byte) {
		if (this.length === this.output.length) {
			const larger = new Uint8Array(this.output.length * 2);
			larger.set(this.output);
			this.output = larger;
		}
		this.output[this.length++] = byte;
	}

	/**
	 * @param {number} value some bits, the first one lowest
	 * @param {number} count how many, at most sixteen
	 * @returns {void}
	 */
	putBits(value, count) {
		this.bits |= value << this.bitCount;
		this.bitCount += count;
		while (this.bitCount >= 8) {
			this.putByte(this.bits & 255);
			this.bits >>>= 8;
			this.bitCount -= 8;
		}
	}

	/**
	 * Fills the last byte.
	 * @returns {void}
	 */
	alignBits() {
		if (this.bitCount > 0) this.putByte(this.bits & 255);
		this.bits = 0;
		this.bitCount = 0;
	}

	/**
	 * @param {number} value a number
	 * @param {boolean} isBig whether its highest byte goes first
	 * @returns {void}
	 */
	putNumber(value, isBig) {
		for (let i = 0; i < 4; i++) {
			this.putByte((value >>> (isBig ? 24 - i * 8 : i * 8)) & 255);
		}
	}

	// Codes

	/**
	 * Makes the best code for the symbols of a block.
	 * @param {Tree} tree the symbols
	 * @returns {number} how many bits the block takes with it
	 */
	buildTree(tree) {
		const { base, codes, counts, extra, lengths, longest } = tree;
		const size = counts.length;
		const nodes = size * 2 + 1;
		const weights = new Int32Array(nodes);
		weights.set(counts);
		const parents = new Uint16Array(nodes);
		const depths = new Uint8Array(nodes);
		const own = new Uint8Array(nodes);
		const heap = new Uint16Array(nodes + 1);
		let heapLength = 0;
		let heapEnd = nodes;
		let last = -1;
		for (let i = 0; i < size; i++) {
			if (counts[i] === 0) continue;
			heap[++heapLength] = last = i;
		}
		// A code has at least two symbols.
		while (heapLength < 2) {
			const node = last < 2 ? ++last : 0;
			heap[++heapLength] = node;
			weights[node] = 1;
		}
		tree.last = last;
		const isLess = (/** @type {number} */ one, /** @type {number} */ other) =>
			weights[one] < weights[other] ||
			(weights[one] === weights[other] && depths[one] <= depths[other]);
		const sink = (/** @type {number} */ from) => {
			let at = from;
			const node = heap[at];
			for (let next = at * 2; next <= heapLength; next *= 2) {
				if (next < heapLength && isLess(heap[next + 1], heap[next])) next++;
				if (isLess(node, heap[next])) break;
				heap[at] = heap[next];
				at = next;
			}
			heap[at] = node;
		};
		for (let i = heapLength >> 1; i >= 1; i--) sink(i);
		let node = size;
		do {
			const least = heap[1];
			heap[1] = heap[heapLength--];
			sink(1);
			const second = heap[1];
			heap[--heapEnd] = least;
			heap[--heapEnd] = second;
			weights[node] = weights[least] + weights[second];
			depths[node] = Math.max(depths[least], depths[second]) + 1;
			parents[least] = parents[second] = node;
			heap[1] = node++;
			sink(1);
		} while (heapLength >= 2);
		heap[--heapEnd] = heap[1];

		// The length of each code, none longer than it may be.
		const lengthCounts = new Uint16Array(16);
		let overflow = 0;
		own[heap[heapEnd]] = 0;
		let at = heapEnd + 1;
		for (; at < nodes; at++) {
			const item = heap[at];
			let length = own[parents[item]] + 1;
			if (length > longest) {
				length = longest;
				overflow++;
			}
			own[item] = length;
			if (item <= last) lengthCounts[length]++;
		}
		const isTooLong = overflow > 0;
		while (overflow > 0) {
			let length = longest - 1;
			while (lengthCounts[length] === 0) length--;
			lengthCounts[length]--;
			lengthCounts[length + 1] += 2;
			lengthCounts[longest]--;
			overflow -= 2;
		}
		for (let length = isTooLong ? longest : 0; length > 0; length--) {
			for (let left = lengthCounts[length]; left > 0;) {
				const item = heap[--at];
				if (item > last) continue;
				own[item] = length;
				left--;
			}
		}
		let total = 0;
		for (let i = 0; i < size; i++) {
			lengths[i] = i <= last && weights[i] > 0 ? own[i] : 0;
			if (counts[i] > 0) {
				total += counts[i] * (lengths[i] + (i >= base ? extra[i - base] : 0));
			}
		}
		codes.fill(0);
		assignCodes(tree, last + 1);
		return total;
	}

	/**
	 * Goes over the lengths of a code, as a block writes them.
	 * @param {Tree} tree a code
	 * @param {(symbol: number, extra: number) => void} run what is done with each symbol, and what follows it
	 * @returns {void}
	 */
	eachLength({ last, lengths }, run) {
		let before = -1;
		let count = 0;
		for (let i = 0; i <= last; i++) {
			const length = lengths[i];
			const next = i === last ? -1 : lengths[i + 1];
			count++;
			const most = length === 0 ? 138 : length === before ? 6 : 7;
			const least = length === 0 || length === before ? 3 : 4;
			if (count < most && length === next) continue;
			if (count < least) {
				for (; count > 0; count--) run(length, 0);
			} else if (length !== 0) {
				if (length !== before) {
					run(length, 0);
					count--;
				}
				run(16, count - 3);
			} else if (count <= 10) {
				run(17, count - 3);
			} else {
				run(18, count - 11);
			}
			count = 0;
			before = length;
		}
	}

	/**
	 * Ends a block: writes it the shortest way there is.
	 * @param {boolean} isLast whether it is the last one
	 * @returns {void}
	 */
	endBlock(isLast) {
		const { blockStart, distances, lengthsTree, literals, start } = this;
		const length = start - blockStart;
		let isFixed = this.strategy === FIXED;
		let lengthCount = 0;
		const own = this.buildTree(literals) + this.buildTree(distances);
		for (const tree of [literals, distances]) {
			this.eachLength(tree, (symbol) => {
				lengthsTree.counts[symbol]++;
			});
		}
		const header = this.buildTree(lengthsTree);
		for (lengthCount = 18; lengthCount >= 3; lengthCount--) {
			if (lengthsTree.lengths[ORDER[lengthCount]] !== 0) break;
		}
		const best = (own + header + 3 * (lengthCount + 1) + 14 + 3 + 7) >>> 3;
		const plain = (this.fixedLength() + 3 + 7) >>> 3;
		isFixed = isFixed || plain <= best;
		// One the window has lost the start of cannot be stored.
		if (length + 4 <= (isFixed ? plain : best) && blockStart >= 0) {
			this.putStored(this.window, blockStart, length, isLast);
		} else if (isFixed) {
			this.putBits(2 + (isLast ? 1 : 0), 3);
			this.putSymbols(this.tables.literals, this.tables.distances);
		} else {
			this.putBits(4 + (isLast ? 1 : 0), 3);
			this.putBits(literals.last - 256, 5);
			this.putBits(distances.last, 5);
			this.putBits(lengthCount - 3, 4);
			for (let i = 0; i <= lengthCount; i++) {
				this.putBits(lengthsTree.lengths[ORDER[i]], 3);
			}
			for (const tree of [literals, distances]) {
				this.eachLength(tree, (symbol, extra) => {
					this.putBits(lengthsTree.codes[symbol], lengthsTree.lengths[symbol]);
					if (symbol > 15) this.putBits(extra, REPEAT_BITS[symbol]);
				});
			}
			this.putSymbols(literals, distances);
		}
		this.startBlock();
		if (isLast) this.alignBits();
		this.blockStart = start;
	}

	/**
	 * @returns {number} how many bits the block takes without a code of its own
	 */
	fixedLength() {
		let total = 0;
		for (const [tree, usual] of [
			[this.literals, this.tables.literals],
			[this.distances, this.tables.distances]
		]) {
			const { base, counts, extra } = tree;
			for (let i = 0; i < counts.length; i++) {
				if (counts[i] === 0) continue;
				total +=
					counts[i] * (usual.lengths[i] + (i >= base ? extra[i - base] : 0));
			}
		}
		return total;
	}

	/**
	 * @param {Uint8Array} bytes what has them
	 * @param {number} from where they start
	 * @param {number} length how many
	 * @param {boolean} isLast whether it is the last block
	 * @returns {void}
	 */
	putStored(bytes, from, length, isLast) {
		this.putBits(isLast ? 1 : 0, 3);
		this.alignBits();
		for (const value of [length, ~length]) {
			this.putByte(value & 255);
			this.putByte((value >> 8) & 255);
		}
		for (let i = 0; i < length; i++) this.putByte(bytes[from + i]);
	}

	/**
	 * @param {Tree} literals the code of bytes and lengths
	 * @param {Tree} distances that of distances
	 * @returns {void}
	 */
	putSymbols(literals, distances) {
		const { distanceBases, distanceCodes, lengthBases, lengthCodes } =
			this.tables;
		for (let i = 0; i < this.count; i++) {
			const value = this.blockValues[i];
			const distance = this.blockDistances[i];
			if (distance === 0) {
				this.putBits(literals.codes[value], literals.lengths[value]);
				continue;
			}
			const code = lengthCodes[value];
			const symbol = code + LITERALS + 1;
			this.putBits(literals.codes[symbol], literals.lengths[symbol]);
			if (LENGTH_BITS[code] > 0) {
				this.putBits(value - lengthBases[code], LENGTH_BITS[code]);
			}
			const far = distance - 1;
			const place = distanceCodes[far < 256 ? far : 256 + (far >> 7)];
			this.putBits(distances.codes[place], distances.lengths[place]);
			if (DISTANCE_BITS[place] > 0) {
				this.putBits(far - distanceBases[place], DISTANCE_BITS[place]);
			}
		}
		this.putBits(literals.codes[END_OF_BLOCK], literals.lengths[END_OF_BLOCK]);
	}

	/**
	 * @param {number} byte a byte that no match has
	 * @returns {boolean} whether the block is full
	 */
	addLiteral(byte) {
		this.blockDistances[this.count] = 0;
		this.blockValues[this.count++] = byte;
		this.literals.counts[byte]++;
		return this.count === this.symbolCount;
	}

	/**
	 * @param {number} distance how far back a match is
	 * @param {number} length how long
	 * @returns {boolean} whether the block is full
	 */
	addMatch(distance, length) {
		const { distanceCodes, lengthCodes } = this.tables;
		const far = distance - 1;
		this.blockDistances[this.count] = distance;
		this.blockValues[this.count++] = length - LEAST_MATCH;
		this.literals.counts[lengthCodes[length - LEAST_MATCH] + LITERALS + 1]++;
		this.distances.counts[distanceCodes[far < 256 ? far : 256 + (far >> 7)]]++;
		return this.count === this.symbolCount;
	}

	// Matches

	/**
	 * Notes where the bytes at a place are.
	 * @param {number} at a place in the window
	 * @returns {number} the last one that seemed the same, `0` for none
	 */
	insert(at) {
		const { head, window } = this;
		const word =
			window[at] |
			(window[at + 1] << 8) |
			(window[at + 2] << 16) |
			(window[at + 3] << 24);
		const key = ((Math.imul(word, 66521) + 66521) >>> 16) & (head.length - 1);
		const before = head[key];
		this.previous[at & (this.size - 1)] = before;
		head[key] = at;
		return before;
	}

	/**
	 * @param {Uint8Array} bytes what is compressed
	 * @returns {void}
	 */
	addSum(bytes) {
		this.total += bytes.length;
		if (this.format === GZIP) {
			this.checksum = crc32(this.checksum, bytes, 0, bytes.length);
		} else if (this.format === ZLIB) {
			this.checksum = adler32(this.checksum, bytes, 0, bytes.length);
		}
	}

	/**
	 * Fills the window with what was given.
	 * @returns {void}
	 */
	fill() {
		const { head, previous, size, window } = this;
		do {
			let room = window.length - 8 - this.ahead - this.start;
			if (this.start >= size + size - LEAST_AHEAD) {
				window.copyWithin(0, size, size * 2);
				this.matchStart -= size;
				this.start -= size;
				this.blockStart -= size;
				if (this.inserted > this.start) this.inserted = this.start;
				for (let i = 0; i < head.length; i++) {
					head[i] = head[i] >= size ? head[i] - size : 0;
				}
				for (let i = 0; i < size; i++) {
					previous[i] = previous[i] >= size ? previous[i] - size : 0;
				}
				room += size;
			}
			const count = Math.min(room, this.input.length - this.at);
			if (count === 0) break;
			const part = this.input.subarray(this.at, this.at + count);
			window.set(part, this.start + this.ahead);
			this.at += count;
			this.ahead += count;
			this.addSum(part);
			while (this.inserted > 0 && this.ahead + this.inserted > LEAST_MATCH) {
				this.insert(this.start - this.inserted);
				this.inserted--;
			}
		} while (this.ahead < LEAST_AHEAD && this.at < this.input.length);
	}

	/**
	 * @param {number} from the place of a match that seems the same
	 * @param {number} known how long the best one is so far
	 * @returns {number} how long the best one is
	 */
	longest(from, known) {
		const { ahead, previous, size, start, window } = this;
		const [good, , usual, most] = LEVELS[this.level];
		const nice = Math.min(usual, ahead);
		const limit = start > size - LEAST_AHEAD ? start - (size - LEAST_AHEAD) : 0;
		const mask = size - 1;
		const longest = Math.min(MOST_MATCH, window.length - 8 - start);
		let tries = known >= good ? most >> 2 : most;
		let best = known;
		let at = from;
		do {
			if (
				window[at + best] === window[start + best] &&
				window[at + best - 1] === window[start + best - 1] &&
				window[at] === window[start] &&
				window[at + 1] === window[start + 1]
			) {
				let length = 2;
				while (
					length < longest &&
					window[at + length] === window[start + length]
				) {
					length++;
				}
				if (length > best) {
					this.matchStart = at;
					best = length;
					if (length >= nice) break;
				}
			}
			at = previous[at & mask];
		} while (at > limit && --tries !== 0);
		return Math.min(best, ahead);
	}

	/**
	 * @param {number} flush how much is to be written now
	 * @returns {boolean} whether there is enough to go on
	 */
	hasMore(flush) {
		if (this.ahead >= LEAST_AHEAD) return true;
		this.fill();
		if (this.ahead < LEAST_AHEAD && flush === NO_FLUSH) return false;
		return this.ahead > 0;
	}

	/**
	 * Takes each match as it is found.
	 * @param {number} flush how much is to be written now
	 * @returns {void}
	 */
	compressFast(flush) {
		const [, most] = LEVELS[this.level];
		while (this.hasMore(flush)) {
			const from = this.ahead >= LEAST_MATCH ? this.insert(this.start) : 0;
			const length =
				from !== 0 && this.start - from <= this.size - LEAST_AHEAD
					? this.longest(from, LEAST_MATCH - 1)
					: 0;
			let isFull;
			if (length >= LEAST_MATCH) {
				isFull = this.addMatch(this.start - this.matchStart, length);
				this.ahead -= length;
				if (length <= most && this.ahead >= LEAST_MATCH) {
					for (let i = 1; i < length; i++) this.insert(this.start + i);
				}
				this.start += length;
			} else {
				isFull = this.addLiteral(this.window[this.start]);
				this.ahead--;
				this.start++;
			}
			if (isFull) this.endBlock(false);
		}
	}

	/**
	 * Looks whether the next byte starts a longer match before it takes one.
	 * @param {number} flush how much is to be written now
	 * @returns {void}
	 */
	compressSlow(flush) {
		const { size, window } = this;
		const [, most] = LEVELS[this.level];
		while (this.hasMore(flush)) {
			const from = this.ahead >= LEAST_MATCH ? this.insert(this.start) : 0;
			const before = this.matchLength;
			const beforeStart = this.matchStart;
			let length = LEAST_MATCH - 1;
			if (
				from !== 0 &&
				before < most &&
				this.start - from <= size - LEAST_AHEAD
			) {
				length = this.longest(from, before);
				if (
					length <= 5 &&
					(this.strategy === FILTERED ||
						(length === LEAST_MATCH && this.start - this.matchStart > TOO_FAR))
				) {
					length = LEAST_MATCH - 1;
				}
			}
			this.matchLength = length;
			if (before >= LEAST_MATCH && length <= before) {
				const last = this.start + this.ahead - LEAST_MATCH;
				const isFull = this.addMatch(this.start - 1 - beforeStart, before);
				this.ahead -= before - 1;
				for (let i = before - 2; i > 0; i--) {
					if (++this.start <= last) this.insert(this.start);
				}
				this.hasLiteral = false;
				this.matchLength = LEAST_MATCH - 1;
				this.start++;
				if (isFull) this.endBlock(false);
				continue;
			}
			if (this.hasLiteral && this.addLiteral(window[this.start - 1])) {
				this.endBlock(false);
			}
			this.hasLiteral = true;
			this.start++;
			this.ahead--;
		}
		if (flush !== NO_FLUSH && this.hasLiteral) {
			this.addLiteral(window[this.start - 1]);
			this.hasLiteral = false;
		}
	}

	/**
	 * Finds runs of one byte alone, or no match at all.
	 * @param {number} flush how much is to be written now
	 * @returns {void}
	 */
	compressRuns(flush) {
		const { window } = this;
		const hasRuns = this.strategy === RUNS;
		while (this.hasMore(flush)) {
			const { start } = this;
			let length = 0;
			if (hasRuns && this.ahead >= LEAST_MATCH && start > 0) {
				const most = Math.min(MOST_MATCH, this.ahead);
				while (length < most && window[start + length] === window[start - 1]) {
					length++;
				}
			}
			const isFull =
				length >= LEAST_MATCH
					? this.addMatch(1, length)
					: this.addLiteral(window[start]);
			const count = length >= LEAST_MATCH ? length : 1;
			this.ahead -= count;
			this.start += count;
			if (isFull) this.endBlock(false);
		}
	}

	/**
	 * Copies what was given.
	 * @param {number} flush how much is to be written now
	 * @returns {void}
	 */
	store(flush) {
		const { input } = this;
		this.addSum(input);
		let at = 0;
		do {
			const end = Math.min(at + 65535, input.length);
			const isLast = flush === FINISH && end === input.length;
			if (end > at || isLast) this.putStored(input, at, end - at, isLast);
			if (isLast) this.alignBits();
			at = end;
		} while (at < input.length);
		// Nothing of it is in the window, for a level that would look there.
		this.forget();
	}

	/**
	 * Looks for no match in what came before.
	 * @returns {void}
	 */
	forget() {
		this.head.fill(0);
		this.start = 0;
		this.blockStart = 0;
		this.inserted = 0;
	}

	/**
	 * @returns {void}
	 */
	putHeader() {
		const { format, level } = this;
		this.isStarted = true;
		if (format === GZIP) {
			const how = level === 9 ? 2 : level < 2 ? 4 : 0;
			for (const byte of [31, 139, 8, 0, 0, 0, 0, 0, how, 3]) {
				this.putByte(byte);
			}
			return;
		}
		const { dictionary } = this;
		if (format === ZLIB) {
			const how =
				this.strategy >= HUFFMAN_ONLY || level < 2
					? 0
					: level < 6
						? 1
						: level === 6
							? 2
							: 3;
			let header = ((8 + ((this.windowBits - 8) << 4)) << 8) | (how << 6);
			if (dictionary !== undefined) header |= 32;
			header += 31 - (header % 31);
			this.putByte(header >> 8);
			this.putByte(header & 255);
			if (dictionary !== undefined) {
				this.putNumber(adler32(1, dictionary, 0, dictionary.length), true);
			}
		}
		if (dictionary === undefined) return;
		const { checksum, format: own } = this;
		this.format = RAW;
		this.input = dictionary.subarray(
			Math.max(0, dictionary.length - this.size)
		);
		this.at = 0;
		this.fill();
		while (this.ahead > LEAST_MATCH) {
			this.insert(this.start++);
			this.ahead--;
		}
		this.inserted = this.ahead;
		this.start += this.ahead;
		this.ahead = 0;
		this.blockStart = this.start;
		this.total = 0;
		this.checksum = checksum;
		this.format = own;
	}

	/**
	 * @param {number} level how hard it tries from now on
	 * @param {number} strategy which matches are looked for
	 * @returns {void}
	 */
	change(level, strategy) {
		this.level = level === -1 ? 6 : level;
		this.strategy = strategy;
	}

	/**
	 * @param {Uint8Array} bytes more of the data
	 * @param {number} flush how much is to be written now
	 * @returns {Uint8Array} what is written
	 */
	push(bytes, flush) {
		this.length = 0;
		if (this.isFinished) return new Uint8Array(0);
		if (!this.isStarted) this.putHeader();
		this.input = bytes;
		this.at = 0;
		// A flush after one that did as much has nothing to add.
		const isAgain =
			bytes.length === 0 && rankOf(flush) <= rankOf(this.lastFlush);
		this.lastFlush = flush;
		if (
			bytes.length > 0 ||
			this.ahead > 0 ||
			(flush !== NO_FLUSH && !isAgain)
		) {
			if (this.level === 0) {
				this.store(flush);
			} else if (this.strategy === HUFFMAN_ONLY || this.strategy === RUNS) {
				this.compressRuns(flush);
			} else if (LEVELS[this.level][4]) {
				this.compressSlow(flush);
			} else {
				this.compressFast(flush);
			}
			if (flush !== NO_FLUSH) {
				this.inserted = Math.min(this.start, LEAST_MATCH - 1);
			}
			if (flush === FINISH) {
				if (this.level > 0) this.endBlock(true);
			} else if (flush !== NO_FLUSH) {
				if (this.count > 0 || this.start > this.blockStart) {
					this.endBlock(false);
				}
				if (flush === PARTIAL_FLUSH) {
					this.putBits(2, 3);
					this.putBits(0, 7);
				} else if (flush !== BLOCK_FLUSH) {
					this.putStored(this.window, 0, 0, false);
					// A reader may start here.
					if (flush === FULL_FLUSH) this.forget();
				}
			}
		}
		if (flush === FINISH) {
			this.isFinished = true;
			if (this.format !== RAW) {
				this.putNumber(this.checksum, this.format === ZLIB);
			}
			if (this.format === GZIP) this.putNumber(this.total % 2 ** 32, false);
		}
		return this.output.slice(0, this.length);
	}
}

module.exports = { Deflater };
