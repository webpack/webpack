/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Rewrites a source by replacing ranges of it, some with other ranges of it,
 * and tells where in the source each character of the result comes from.
 */

/**
 * Some text, and the place in the source it stands for.
 * @typedef {{ text: string, at: number }} Written
 */

/** @typedef {[number, number]} Range a start and an end in the source */

/** @typedef {string | Written | Range} Piece what a range is replaced with: text that stands for the range's start, or a range of the source with its own edits */

/**
 * A range of the source and what it is replaced with.
 * @typedef {object} Edit
 * @property {number} start where it starts
 * @property {number} end where it ends, the start for an insertion
 * @property {Piece[]} pieces what comes there
 */

/**
 * A run of the result.
 * @typedef {object} Run
 * @property {number} out where it starts in the result
 * @property {number} at where it comes from
 * @property {boolean} isSource whether it is the source's own text, else all of it stands for `at`
 */

/**
 * A source with its edits made.
 */
class EditedSource {
	/**
	 * @param {string} source the source
	 * @param {Edit[]} edits what to change, an outer one before those inside it
	 */
	constructor(source, edits) {
		/** @type {string} */
		this.source = source;
		/** @type {Edit[]} */
		this.edits = edits
			.map((edit, order) => ({ edit, order }))
			.sort((a, b) => a.edit.start - b.edit.start || a.order - b.order)
			.map(({ edit }) => edit);
		/** @type {Run[]} */
		this.runs = [];
		/** @type {string[]} */
		this.parts = [];
		/** @type {number} */
		this.length = 0;
		this.write(0, source.length);
		/** @type {string} */
		this.code = this.parts.join("");
	}

	/**
	 * @param {string} text text of the result
	 * @param {number} at where it comes from
	 * @param {boolean} isSource whether it is the source's own
	 * @returns {void}
	 */
	add(text, at, isSource) {
		if (text === "") return;
		this.runs.push({ out: this.length, at, isSource });
		this.parts.push(text);
		this.length += text.length;
	}

	/**
	 * Writes a range of the source with the edits inside it.
	 * @param {number} from where it starts
	 * @param {number} to where it ends
	 * @returns {void}
	 */
	write(from, to) {
		const { edits, source } = this;
		let low = 0;
		let high = edits.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (edits[middle].start < from) low = middle + 1;
			else high = middle;
		}
		let at = from;
		for (let i = low; i < edits.length && edits[i].start <= to; i++) {
			const { start, end, pieces } = edits[i];
			// One inside a range that is gone goes with it.
			if (start < at || end > to) continue;
			this.add(source.slice(at, start), at, true);
			for (const piece of pieces) {
				if (typeof piece === "string") this.add(piece, start, false);
				else if (Array.isArray(piece)) this.write(piece[0], piece[1]);
				else this.add(piece.text, piece.at, false);
			}
			at = end;
		}
		this.add(source.slice(at, to), at, true);
	}

	/**
	 * @param {number} offset a place in the result
	 * @returns {number} the place in the source it comes from
	 */
	originOf(offset) {
		const { runs } = this;
		let low = 0;
		let high = runs.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (runs[middle].out <= offset) low = middle + 1;
			else high = middle;
		}
		if (low === 0) return 0;
		const { out, at, isSource } = runs[low - 1];
		return isSource ? Math.min(at + offset - out, this.source.length) : at;
	}

	/**
	 * @param {number} origin a place in the source
	 * @returns {number} the first place in the result that comes from it, `0` for none
	 */
	placeOf(origin) {
		for (const [i, { out, at, isSource }] of this.runs.entries()) {
			const next = this.runs[i + 1];
			const length = (next === undefined ? this.length : next.out) - out;
			if (isSource && origin >= at && origin < at + length) {
				return out + origin - at;
			}
		}
		// It was written anew, for the place it had.
		const written = this.runs.find(
			({ at, isSource }) => !isSource && at === origin
		);
		return written === undefined ? 0 : written.out;
	}
}

module.exports = { EditedSource };
