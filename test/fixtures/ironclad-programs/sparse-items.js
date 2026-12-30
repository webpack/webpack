"use strict";

// The shapes the Markdown parser compiles with: arrays written past their end
// and read past it, a stack popped empty, an item tested with `!==`, a
// record spread with its offsets, and a borrow a `break` ends.

const { kindsOf } = require("./sparse-kinds");

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */
/** @import { Spans } from "./sparse-kinds.js" */

/** @typedef {{ start: i32, offsets?: i32[] }} Piece */
/** @typedef {{ name: string, open: boolean }} View */

/**
 * @param {i32} at where to write
 * @returns {string} each slot of a sparse list: a hole reads `undefined`
 */
function holes(at) {
	/** @type {Mutable<(string | i32 | undefined)[]>} */
	const items = [];
	items[at] = "x";
	items[at + 2] = 7;
	let out = `${items.length}:`;
	for (let i = 0; i <= at + 3; i++) {
		const item = items[i];
		out += item === undefined ? "_" : String(item);
	}
	return out;
}

/**
 * @param {i32} count how many frames to push
 * @returns {i32} how many pops gave one
 */
function drained(count) {
	/** @type {Mutable<{ at: i32 }[]>} */
	const stack = [];
	for (let i = 0; i < count; i++) stack.push({ at: i });
	let found = 0;
	for (let i = 0; i <= count; i++) {
		const frame = stack.pop();
		if (frame === undefined) break;
		found += frame.at + 1;
	}
	return found;
}

/**
 * @param {i32} depth how many views there are
 * @returns {i32} how many views were found before the end
 */
function walked(depth) {
	/** @type {Mutable<View[]>} */
	const views = [];
	for (let i = 0; i < depth; i++) views.push({ name: `v${i}`, open: true });
	let level = 0;
	while (true) {
		const child = views[level];
		if (child !== undefined) {
			level++;
			continue;
		}
		break;
	}
	return level;
}

/**
 * @param {i32} start where the copy starts
 * @returns {i32} the copy's start and offsets summed, then the original's
 */
function spreadOffsets(start) {
	/** @type {Piece} */
	const piece = { start: 1, offsets: [1, 2, 3] };
	/** @type {Piece} */
	const copy = { ...piece, start };
	let sum = copy.start;
	if (copy.offsets !== undefined) {
		for (const offset of copy.offsets) sum += offset;
	}
	if (piece.offsets !== undefined) {
		for (const offset of piece.offsets) sum += offset * 100;
	}
	return sum;
}

/**
 * @param {MutablyBorrowed<View[]>} views the views
 * @returns {i32} where the first closed view is, the views past it cut
 */
function cutAtClosed(views) {
	let level = 0;
	while (level < views.length) {
		/** @type {MutablyBorrowed<View>} */
		const view = views[level];
		if (!view.open) {
			views.length = level + 1;
			break;
		}
		view.name += "!";
		level++;
	}
	return level;
}

/**
 * @param {i32} closed which view is closed
 * @returns {string} what is left of the views
 */
function cut(closed) {
	/** @type {Mutable<View[]>} */
	const views = [];
	for (let i = 0; i < 4; i++) views.push({ name: `v${i}`, open: i !== closed });
	const at = cutAtClosed(views);
	let out = `${at}`;
	for (const view of views) out += ` ${view.name}`;
	return out;
}

/**
 * @param {string} text a word
 * @returns {string} it lowercased, uppercased and lowercased, as a label is folded
 */
function folded(text) {
	return text.toLowerCase().toUpperCase().toLowerCase();
}

/**
 * @param {i32} count how many spans
 * @returns {string} the kinds another file's record and option name
 */
function kinds(count) {
	/** @type {Mutable<Spans>} */
	const spans = { kinds: [], count };
	for (let i = 0; i < count; i++) spans.kinds.push(i % 2 === 0 ? "yaml" : "toml");
	return kindsOf(spans);
}

module.exports = { cut, drained, folded, holes, kinds, spreadOffsets, walked };
