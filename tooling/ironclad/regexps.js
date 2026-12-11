/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Regular expressions for code in ironclad's subset: a backtracking matcher
 * running a program of `i32` words that `regexp-program.js` builds from a
 * pattern, with JavaScript's semantics (leftmost first, captures, lookahead,
 * backreferences). Written in the subset, it runs on Node.js and compiled.
 */

/** @import { i32 } from "./numbers.d.ts" */

const { load32, trap } = require("./memory");

// A program's header, in words: what a match needs before its code.
const SLOT_COUNT = 0;
const REGISTER_COUNT = 1;
const ANCHORED = 2;
const HEADER = 3;

// The instructions, each an opcode and its operands, in words.
const OP_MATCH = 0;
// A code unit: `OP_CHAR unit`.
const OP_CHAR = 1;
// A class: `OP_CLASS table negate`, the table an ASCII bitmap, a count and ranges.
const OP_CLASS = 2;
// Any unit but a line terminator.
const OP_ANY = 3;
// Try `first`, then `second`: `OP_SPLIT first second`.
const OP_SPLIT = 4;
const OP_JUMP = 5;
// Write the position into a capture slot: `OP_SAVE slot`.
const OP_SAVE = 6;
const OP_START = 7;
const OP_END = 8;
const OP_WORD_BOUNDARY = 9;
const OP_NOT_WORD_BOUNDARY = 10;
// A lookahead: `OP_LOOK negate body next`, the body ending in `OP_MATCH`.
const OP_LOOK = 11;
// The text a group captured, again: `OP_BACKREF group`.
const OP_BACKREF = 12;
// A loop's start position, and the check that an iteration moved past it.
const OP_MARK = 13;
const OP_CHECK = 14;
// Unset the capture slots `from` up to `to`: `OP_CLEAR from to`.
const OP_CLEAR = 15;

// The backtrack stack's entries, three words each: a choice, or a value to restore.
const CHOICE = 0;
const RESTORE_SLOT = 1;
const RESTORE_REGISTER = 2;

/**
 * @param {i32} program a program
 * @param {i32} index a word's index
 * @returns {i32} the word
 */
function word(program, index) {
	return load32(program + index * 4);
}

/**
 * @param {i32} program a program
 * @param {i32} table a class table's index
 * @param {i32} unit a code unit
 * @returns {boolean} whether the class holds it
 */
function inClass(program, table, unit) {
	if (unit < 128) {
		return ((word(program, table + (unit >> 5)) >> (unit & 31)) & 1) === 1;
	}
	const count = word(program, table + 4);
	let low = 0;
	let high = count - 1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		const range = table + 5 + middle * 2;
		if (unit < word(program, range)) {
			high = middle - 1;
		} else if (unit > word(program, range + 1)) {
			low = middle + 1;
		} else {
			return true;
		}
	}
	return false;
}

/**
 * @param {string} text the text
 * @param {i32} pos a position
 * @returns {boolean} whether the unit there is a word character, `[A-Za-z0-9_]`
 */
function isWordAt(text, pos) {
	if (pos < 0 || pos >= text.length) return false;
	const unit = text.charCodeAt(pos);
	return (
		(unit >= 97 && unit <= 122) ||
		(unit >= 65 && unit <= 90) ||
		(unit >= 48 && unit <= 57) ||
		unit === 95
	);
}

/**
 * @borrowMut stack
 * @param {i32[]} stack the backtrack stack
 * @param {i32} kind the entry's kind
 * @param {i32} first its first operand
 * @param {i32} second its second
 * @returns {void}
 */
function pushEntry(stack, kind, first, second) {
	stack.push(kind);
	stack.push(first);
	stack.push(second);
}

/**
 * Runs the program from `pc` at `pos`, backtracking no further than the
 * stack's length on entry.
 * @borrowMut slots
 * @borrowMut registers
 * @borrowMut stack
 * @param {i32} program the program
 * @param {string} text the text
 * @param {i32} pc where to start in the code
 * @param {i32} pos where to start in the text
 * @param {Int32Array} slots the capture slots
 * @param {Int32Array} registers each loop's start position
 * @param {i32[]} stack the backtrack stack
 * @returns {i32} where the match ends, `-1` when there is none
 */
function run(program, text, pc, pos, slots, registers, stack) {
	const base = stack.length;
	let at = pc;
	let position = pos;
	for (;;) {
		let failed = false;
		const op = word(program, at);
		switch (op) {
			case 0: // OP_MATCH
				return position;
			case 1: // OP_CHAR
				if (
					position < text.length &&
					text.charCodeAt(position) === word(program, at + 1)
				) {
					position++;
					at += 2;
				} else {
					failed = true;
				}
				break;
			case 2: // OP_CLASS
				if (
					position < text.length &&
					inClass(program, word(program, at + 1), text.charCodeAt(position)) !==
						(word(program, at + 2) === 1)
				) {
					position++;
					at += 3;
				} else {
					failed = true;
				}
				break;
			case 3: {
				// OP_ANY
				if (position >= text.length) {
					failed = true;
					break;
				}
				const unit = text.charCodeAt(position);
				if (unit === 10 || unit === 13 || unit === 0x2028 || unit === 0x2029) {
					failed = true;
				} else {
					position++;
					at++;
				}
				break;
			}
			case 4: // OP_SPLIT
				pushEntry(stack, CHOICE, word(program, at + 2), position);
				at = word(program, at + 1);
				break;
			case 5: // OP_JUMP
				at = word(program, at + 1);
				break;
			case 6: {
				// OP_SAVE
				const slot = word(program, at + 1);
				pushEntry(stack, RESTORE_SLOT, slot, slots[slot]);
				slots[slot] = position;
				at += 2;
				break;
			}
			case 7: // OP_START
				if (position === 0) at++;
				else failed = true;
				break;
			case 8: // OP_END
				if (position === text.length) at++;
				else failed = true;
				break;
			case 9: // OP_WORD_BOUNDARY
			case 10: {
				// OP_NOT_WORD_BOUNDARY
				const boundary =
					isWordAt(text, position - 1) !== isWordAt(text, position);
				if (boundary === (op === 9)) at++;
				else failed = true;
				break;
			}
			case 11: {
				// OP_LOOK
				const negate = word(program, at + 1) === 1;
				const mark = stack.length;
				const found =
					run(
						program,
						text,
						word(program, at + 2),
						position,
						slots,
						registers,
						stack
					) !== -1;
				if (found && !negate) {
					// What the body captured stays, undone if the match backtracks past it.
					keepRestores(stack, mark);
					at = word(program, at + 3);
				} else {
					undoTo(stack, mark, slots, registers);
					// Here a positive one did not match, or a negative one did.
					if (found !== negate) at = word(program, at + 3);
					else failed = true;
				}
				break;
			}
			case 12: {
				// OP_BACKREF
				const group = word(program, at + 1);
				const start = slots[group * 2];
				const end = slots[group * 2 + 1];
				// A group that did not take part matches the empty string.
				if (start < 0 || end < 0) {
					at += 2;
					break;
				}
				const length = end - start;
				if (position + length > text.length) {
					failed = true;
					break;
				}
				let same = true;
				for (let i = 0; i < length; i++) {
					if (text.charCodeAt(start + i) !== text.charCodeAt(position + i)) {
						same = false;
						break;
					}
				}
				if (same) {
					position += length;
					at += 2;
				} else {
					failed = true;
				}
				break;
			}
			case 13: {
				// OP_MARK
				const register = word(program, at + 1);
				pushEntry(stack, RESTORE_REGISTER, register, registers[register]);
				registers[register] = position;
				at += 2;
				break;
			}
			case 14: // OP_CHECK
				// An iteration that matched the empty string fails, as JavaScript's does.
				if (registers[word(program, at + 1)] === position) failed = true;
				else at += 2;
				break;
			case 15: {
				// OP_CLEAR
				const to = word(program, at + 2);
				for (let slot = word(program, at + 1); slot < to; slot++) {
					pushEntry(stack, RESTORE_SLOT, slot, slots[slot]);
					slots[slot] = -1;
				}
				at += 3;
				break;
			}
			default:
				trap();
		}
		if (!failed) continue;
		// Backtrack: undo to the last choice, and take its other way.
		let resumed = false;
		while (stack.length > base) {
			const second = /** @type {i32} */ (stack.pop());
			const first = /** @type {i32} */ (stack.pop());
			const kind = /** @type {i32} */ (stack.pop());
			if (kind === CHOICE) {
				at = first;
				position = second;
				resumed = true;
				break;
			}
			if (kind === RESTORE_SLOT) slots[first] = second;
			else registers[first] = second;
		}
		if (!resumed) return -1;
	}
}

/**
 * After a lookahead matched: drops its choices, keeping what restores a capture.
 * @borrowMut stack
 * @param {i32[]} stack the backtrack stack
 * @param {i32} mark its length before the lookahead
 * @returns {void}
 */
function keepRestores(stack, mark) {
	let kept = mark;
	for (let entry = mark; entry < stack.length; entry += 3) {
		if (stack[entry] !== CHOICE) {
			stack[kept] = stack[entry];
			stack[kept + 1] = stack[entry + 1];
			stack[kept + 2] = stack[entry + 2];
			kept += 3;
		}
	}
	while (stack.length > kept) stack.pop();
}

/**
 * Undoes every entry above `mark`: what a lookahead wrote, as if it never ran.
 * @borrowMut slots
 * @borrowMut registers
 * @borrowMut stack
 * @param {i32[]} stack the backtrack stack
 * @param {i32} mark its length before the lookahead
 * @param {Int32Array} slots the capture slots
 * @param {Int32Array} registers each loop's start position
 * @returns {void}
 */
function undoTo(stack, mark, slots, registers) {
	while (stack.length > mark) {
		const second = /** @type {i32} */ (stack.pop());
		const first = /** @type {i32} */ (stack.pop());
		const kind = /** @type {i32} */ (stack.pop());
		if (kind === RESTORE_SLOT) slots[first] = second;
		else if (kind === RESTORE_REGISTER) registers[first] = second;
	}
}

/**
 * Finds the first match at or after `start`, or only at `start` when sticky.
 * @param {i32} program a program
 * @param {string} text the text
 * @param {i32} start where to look from
 * @param {boolean} sticky whether the match must start there
 * @returns {Int32Array} each capture's start and end, `-1` for one that did not take part; the first pair `-1` when nothing matched
 */
function regexpMatch(program, text, start, sticky) {
	/** @mut */
	const slots = new Int32Array(word(program, SLOT_COUNT));
	/** @mut */
	const registers = new Int32Array(word(program, REGISTER_COUNT));
	/** @mut @type {i32[]} */
	const stack = [];
	// An anchored pattern matches at the start or nowhere.
	const last =
		sticky || word(program, ANCHORED) === 1
			? Math.min(start, text.length)
			: text.length;
	for (let from = start; from <= last; from++) {
		for (let slot = 0; slot < slots.length; slot++) slots[slot] = -1;
		const end = run(program, text, HEADER, from, slots, registers, stack);
		if (end !== -1) {
			slots[0] = from;
			slots[1] = end;
			return slots;
		}
	}
	slots[0] = -1;
	slots[1] = -1;
	return slots;
}

module.exports = {
	ANCHORED,
	HEADER,
	OP_ANY,
	OP_BACKREF,
	OP_CHAR,
	OP_CHECK,
	OP_CLASS,
	OP_CLEAR,
	OP_END,
	OP_JUMP,
	OP_LOOK,
	OP_MARK,
	OP_MATCH,
	OP_NOT_WORD_BOUNDARY,
	OP_SAVE,
	OP_SPLIT,
	OP_START,
	OP_WORD_BOUNDARY,
	REGISTER_COUNT,
	SLOT_COUNT,
	regexpMatch
};
