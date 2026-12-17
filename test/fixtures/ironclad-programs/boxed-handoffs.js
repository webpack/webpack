"use strict";

// A token's value handed on, as the JavaScript parser hands it: a boxed value
// read as its string, written out, passed while its field changes, and a
// record moved into a list of boxed values.

/** @typedef {{ raw: string, cooked: string | null }} Chunk */

/** @typedef {string | number | boolean | Chunk | null | undefined} Carried */

/**
 * A line.
 * @implements {Shared}
 */
class Spot {
	/**
	 * @param {number} line which line
	 */
	constructor(line) {
		this.line = line;
	}
}

class Reader {
	/**
	 * @param {boolean} track whether lines are tracked
	 */
	constructor(track) {
		this.track = track;
		/** @type {Carried} */
		this.value = null;
		/** @type {Carried[]} */
		this.kept = [];
		/** @type {Spot | undefined} */
		this.endLoc = this.here();
	}

	/**
	 * @returns {Spot | undefined} where it stands, when tracked
	 */
	here() {
		if (this.track) return new Spot(3);
	}

	/**
	 * @param {string | number} value what the token carried
	 * @returns {string} it, read after the next token replaced it
	 */
	keep(value) {
		this.value = 1;
		/** @type {MutablyBorrowed<Carried[]>} */
		const kept = this.kept;
		kept[kept.length] = value;
		return `${String(value)}`;
	}

	/**
	 * @param {string} raw a chunk's text
	 * @returns {void}
	 */
	chunk(raw) {
		/** @type {Chunk} */
		const made = { raw, cooked: null };
		this.add(made);
	}

	/**
	 * @param {Carried} value a value
	 * @returns {void}
	 */
	add(value) {
		this.kept.push(value);
	}
}

/**
 * @param {number} n how many words
 * @returns {string} what was read, kept and written out
 */
const read = (n) => {
	/** @type {Mutable<Reader>} */
	const reader = new Reader(n > 1);
	let out = reader.endLoc === undefined ? "-" : `${reader.endLoc.line}`;
	for (let i = 0; i < n; i++) {
		if (i % 2 === 0) reader.value = `w${i}`;
		else reader.value = i;
		/** @type {string} */
		let name = "";
		if (typeof reader.value === "string") {
			name = /** @type {string} */ (reader.value);
		}
		out += ` ${name}:${reader.keep(/** @type {string | number} */ (reader.value))}`;
		reader.chunk(`c${i}`);
	}
	/** @type {Carried} */
	let last = true;
	if (n > 2) last = undefined;
	reader.value = false;
	return `${out} ${reader.kept.length} ${String(last)} ${String(reader.value)}`;
};

module.exports = { read };
