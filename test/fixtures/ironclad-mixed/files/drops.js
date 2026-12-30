/** @ironclad strict */

"use strict";

/** @import { i32, i64, u64 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

const { inspect, keep, make, scale, watch } =
	/**
	 * @type {{
	 *   inspect: (note: Borrowed<Note>, again: (value: i32) => i32) => string,
	 *   keep: (note: Note) => void,
	 *   make: (text: string) => Note,
	 *   scale: (value: i64) => i64,
	 *   watch: (run: (text: string) => void, note: MutablyBorrowed<Note>) => boolean
	 * }}
	 */ (require("./notes"));

let disposed = 0;

class Note {
	/**
	 * @param {string} text what it says
	 */
	constructor(text) {
		/** @type {string} */
		this.text = text;
		/** @type {i64} */
		this.id = 5n;
	}

	/**
	 * @param {string} text what it is to say
	 * @returns {void}
	 */
	set(text) {
		this.text = text;
	}

	/**
	 * @param {(text: string) => void} run called with what it says
	 * @returns {i32} how long that is
	 */
	read(run) {
		run(this.text);
		return this.text.length;
	}
}

class Watcher {
	/**
	 * @param {i32} count a number
	 */
	constructor(count) {
		/** @type {i32} */
		this.count = count;
	}

	/**
	 * Tells that it is over.
	 */
	[Symbol.dispose]() {
		disposed += this.count;
	}
}

/**
 * @returns {i32} what the watchers disposed of counted
 */
function disposals() {
	return disposed;
}

/**
 * @param {string} text what the notes say
 * @returns {string} what the dynamic side makes of them
 */
function round(text) {
	/** @type {Mutable<Note>} */
	const note = new Note(text);
	let told = "";
	const first = inspect(note, (value) => value * 2);
	const isDone = watch((said) => {
		told += said;
	}, note);
	const made = make(note.text);
	const out = first + "|" + told + "|" + note.text + "|" + made.text;
	keep(made);
	return out + (isDone ? "|done" : "");
}

/**
 * @param {i64} value a wide number
 * @returns {i64} it, scaled by the dynamic side and one more
 */
function next(value) {
	return scale(value) + 1n;
}

/**
 * @param {u64} value a wide number
 * @returns {u64} half of it
 */
function half(value) {
	return value / 2n;
}

module.exports = { Note, Watcher, disposals, half, next, round };
