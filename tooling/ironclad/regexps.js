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

/** @import { i32 } from "./ironclad.d.ts" */

const { load32, trap } = require("./memory");

// A program's header, in words: what a match needs before its code.
const SLOT_COUNT = 0;
const REGISTER_COUNT = 1;
const ANCHORED = 2;
// Whether it reads code points, as the `u` flag does: `1` or `0`.
const UNICODE = 3;
const HEADER = 4;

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
// A lookbehind's body reads leftward: the unit, class, any and backreference before the position.
const OP_CHAR_BACK = 16;
const OP_CLASS_BACK = 17;
const OP_ANY_BACK = 18;
const OP_BACKREF_BACK = 19;
// Under the `u` flag, a class and any read a code point: a surrogate pair is one.
const OP_CLASS_POINT = 20;
const OP_ANY_POINT = 21;
// A backreference under `i`: `OP_BACKREF_FOLD group table`, the table each folding unit's canonical one.
const OP_BACKREF_FOLD = 22;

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
 * @param {i32} unit a code unit
 * @returns {boolean} whether it ends a line, which `.` does not match
 */
function isLineTerminator(unit) {
	return unit === 10 || unit === 13 || unit === 0x2028 || unit === 0x2029;
}

/**
 * @param {string} text the text
 * @param {i32} pos a position in it
 * @returns {i32} the length of the code point there: 2 for a surrogate pair, else 1
 */
function pointLength(text, pos) {
	if (pos + 1 >= text.length) return 1;
	const high = text.charCodeAt(pos);
	const low = text.charCodeAt(pos + 1);
	return high >= 0xd800 && high <= 0xdbff && low >= 0xdc00 && low <= 0xdfff
		? 2
		: 1;
}

/**
 * @param {string} text the text
 * @param {i32} pos a position in it
 * @returns {i32} the code point there, a lone surrogate as itself
 */
function pointAt(text, pos) {
	const unit = text.charCodeAt(pos);
	if (pointLength(text, pos) === 1) return unit;
	return (unit - 0xd800) * 0x400 + text.charCodeAt(pos + 1) - 0xdc00 + 0x10000;
}

/**
 * @param {i32} program a program
 * @param {i32} table its fold table: a count, then pairs of a unit and its canonical unit, by unit
 * @param {i32} unit a code unit
 * @returns {i32} the unit `i` compares it as, JavaScript's `Canonicalize`
 */
function canonical(program, table, unit) {
	if (unit < 128) return unit >= 97 && unit <= 122 ? unit - 32 : unit;
	let low = 0;
	let high = word(program, table) - 1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		const pair = table + 1 + middle * 2;
		const at = word(program, pair);
		if (unit < at) high = middle - 1;
		else if (unit > at) low = middle + 1;
		else return word(program, pair + 1);
	}
	return unit;
}

/**
 * How a backreference matches: the text its group captured, again.
 * @param {i32} program the program
 * @param {string} text the text
 * @param {Borrowed<Int32Array>} slots the capture slots
 * @param {i32} group the group
 * @param {i32} position where the copy starts, or ends when reading leftward
 * @param {boolean} backward whether it reads leftward
 * @param {i32} table the fold table under `i`, `-1` without it
 * @returns {i32} how many units it matched, `-1` when it did not; a group that did not take part matches none
 */
function backreference(program, text, slots, group, position, backward, table) {
	const start = slots[group * 2];
	const end = slots[group * 2 + 1];
	if (start < 0 || end < 0) return 0;
	const length = end - start;
	const from = backward ? position - length : position;
	if (from < 0 || from + length > text.length) return -1;
	for (let i = 0; i < length; i++) {
		const captured = text.charCodeAt(start + i);
		const here = text.charCodeAt(from + i);
		if (captured === here) continue;
		if (
			table === -1 ||
			canonical(program, table, captured) !== canonical(program, table, here)
		) {
			return -1;
		}
	}
	return length;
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
 * @param {MutablyBorrowed<i32[]>} stack the backtrack stack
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
 * @param {i32} program the program
 * @param {string} text the text
 * @param {i32} pc where to start in the code
 * @param {i32} pos where to start in the text
 * @param {MutablyBorrowed<Int32Array>} slots the capture slots
 * @param {MutablyBorrowed<Int32Array>} registers each loop's start position
 * @param {MutablyBorrowed<i32[]>} stack the backtrack stack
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
				if (isLineTerminator(text.charCodeAt(position))) {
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
			case 12: // OP_BACKREF
			case 19: // OP_BACKREF_BACK
			case 22: {
				// OP_BACKREF_FOLD
				const length = backreference(
					program,
					text,
					slots,
					word(program, at + 1),
					position,
					op === 19,
					op === 22 ? word(program, at + 2) : -1
				);
				if (length === -1) {
					failed = true;
				} else {
					position += op === 19 ? -length : length;
					at += op === 22 ? 3 : 2;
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
			case 16: // OP_CHAR_BACK
				if (
					position > 0 &&
					text.charCodeAt(position - 1) === word(program, at + 1)
				) {
					position--;
					at += 2;
				} else {
					failed = true;
				}
				break;
			case 17: // OP_CLASS_BACK
				if (
					position > 0 &&
					inClass(
						program,
						word(program, at + 1),
						text.charCodeAt(position - 1)
					) !==
						(word(program, at + 2) === 1)
				) {
					position--;
					at += 3;
				} else {
					failed = true;
				}
				break;
			case 18: // OP_ANY_BACK
				if (position > 0 && !isLineTerminator(text.charCodeAt(position - 1))) {
					position--;
					at++;
				} else {
					failed = true;
				}
				break;
			case 20: // OP_CLASS_POINT
				if (
					position < text.length &&
					inClass(program, word(program, at + 1), pointAt(text, position)) !==
						(word(program, at + 2) === 1)
				) {
					position += pointLength(text, position);
					at += 3;
				} else {
					failed = true;
				}
				break;
			case 21: // OP_ANY_POINT
				if (
					position < text.length &&
					!isLineTerminator(text.charCodeAt(position))
				) {
					position += pointLength(text, position);
					at++;
				} else {
					failed = true;
				}
				break;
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
 * @param {MutablyBorrowed<i32[]>} stack the backtrack stack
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
 * @param {MutablyBorrowed<i32[]>} stack the backtrack stack
 * @param {i32} mark its length before the lookahead
 * @param {MutablyBorrowed<Int32Array>} slots the capture slots
 * @param {MutablyBorrowed<Int32Array>} registers each loop's start position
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
 * Where the next match is tried from after one at `pos`, or after an empty one.
 * @param {string} text the text
 * @param {i32} pos a position
 * @param {boolean} unicode whether the program reads code points, so a pair is stepped over whole
 * @returns {i32} how far to step
 */
function step(text, pos, unicode) {
	return unicode ? pointLength(text, pos) : 1;
}

/**
 * @param {i32} program a program
 * @returns {boolean} whether it reads code points, under the `u` flag
 */
function isUnicode(program) {
	return word(program, UNICODE) === 1;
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
	/** @type {Mutable<Int32Array>} */
	const slots = new Int32Array(word(program, SLOT_COUNT));
	/** @type {Mutable<Int32Array>} */
	const registers = new Int32Array(word(program, REGISTER_COUNT));
	/** @type {Mutable<i32[]>} */
	const stack = [];
	const unicode = word(program, UNICODE) === 1;
	// Under the `u` flag a start between a surrogate pair's halves reads from
	// the pair, as V8 does.
	const first =
		unicode &&
		start > 0 &&
		start < text.length &&
		text.charCodeAt(start) >= 0xdc00 &&
		text.charCodeAt(start) <= 0xdfff &&
		text.charCodeAt(start - 1) >= 0xd800 &&
		text.charCodeAt(start - 1) <= 0xdbff
			? start - 1
			: start;
	// An anchored pattern matches at the start or nowhere.
	const last =
		sticky || word(program, ANCHORED) === 1
			? Math.min(first, text.length)
			: text.length;
	// A match must start with the unit or class that opens the program: the
	// positions that cannot are skipped without running it.
	const op = unicode || last < text.length ? -1 : word(program, HEADER);
	for (let from = first; from <= last; from += step(text, from, unicode)) {
		if (op === OP_CHAR) {
			const unit = word(program, HEADER + 1);
			while (from < text.length && text.charCodeAt(from) !== unit) from++;
			if (from === text.length) break;
		} else if (op === OP_CLASS) {
			const table = word(program, HEADER + 1);
			const negate = word(program, HEADER + 2) === 1;
			while (
				from < text.length &&
				inClass(program, table, text.charCodeAt(from)) === negate
			) {
				from++;
			}
			if (from === text.length) break;
		}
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

/**
 * @param {i32} unit a code unit
 * @returns {boolean} whether it is an ASCII digit
 */
function isDigit(unit) {
	return unit >= 48 && unit <= 57;
}

/**
 * The text a `replace` puts for one match: `$$`, `$&`, `` $` ``, `$'` and
 * `$n` or `$nn` read as `String.prototype.replace` reads them.
 * @param {string} replacement what replaces the match
 * @param {string} text the text matched
 * @param {Borrowed<Int32Array>} slots the match's captures
 * @returns {string} the replacement with each pattern put in
 */
function expand(replacement, text, slots) {
	const groups = (slots.length >> 1) - 1;
	let out = "";
	let i = 0;
	while (i < replacement.length) {
		const unit = replacement.charCodeAt(i);
		if (unit !== 36 || i + 1 >= replacement.length) {
			out += replacement.slice(i, i + 1);
			i++;
			continue;
		}
		const next = replacement.charCodeAt(i + 1);
		let group = -1;
		let skip = 2;
		if (next === 36) {
			out += "$";
		} else if (next === 38) {
			group = 0;
		} else if (next === 96) {
			out += text.slice(0, slots[0]);
		} else if (next === 39) {
			out += text.slice(slots[1]);
		} else if (isDigit(next)) {
			const one = next - 48;
			const two =
				i + 2 < replacement.length && isDigit(replacement.charCodeAt(i + 2))
					? one * 10 + replacement.charCodeAt(i + 2) - 48
					: -1;
			// Two digits when they name a group, else one; neither is left as written.
			if (two >= 1 && two <= groups) {
				group = two;
				skip = 3;
			} else if (one >= 1 && one <= groups) {
				group = one;
			} else {
				out += "$";
				skip = 1;
			}
		} else {
			out += "$";
			skip = 1;
		}
		// A group that did not take part puts nothing.
		if (group !== -1 && slots[group * 2] !== -1) {
			out += text.slice(slots[group * 2], slots[group * 2 + 1]);
		}
		i += skip;
	}
	return out;
}

/**
 * `text.replace(regexp, replacement)` for a string replacement: the first
 * match, or every match of a global one.
 * @param {i32} program a program
 * @param {string} text the text
 * @param {string} replacement what replaces each match, its `$` patterns put in
 * @param {boolean} global whether every match is replaced
 * @param {boolean} sticky whether each match starts where the last one ended
 * @returns {string} the text with the matches replaced
 */
function regexpReplace(program, text, replacement, global, sticky) {
	let out = "";
	let kept = 0;
	let at = 0;
	while (at <= text.length) {
		const slots = regexpMatch(program, text, at, sticky);
		if (slots[0] === -1) break;
		out += text.slice(kept, slots[0]);
		out += expand(replacement, text, slots);
		kept = slots[1];
		if (!global) break;
		// An empty match moves on by one unit, or one code point under `u`.
		at =
			slots[1] === slots[0]
				? slots[1] + step(text, slots[1], isUnicode(program))
				: slots[1];
	}
	return out + text.slice(kept);
}

/**
 * `text.replace(regexp, replace)` for a function replacing: the first match,
 * or every match of a global one, replaced by what it returns.
 * @param {i32} program a program
 * @param {string} text the text
 * @param {(text: string, slots: Int32Array) => string} replace what replaces a match, given the text and the match's slots
 * @param {boolean} global whether every match is replaced
 * @param {boolean} sticky whether each match starts where the last one ended
 * @returns {string} the text with the matches replaced
 */
function regexpReplaceWith(program, text, replace, global, sticky) {
	let out = "";
	let kept = 0;
	let at = 0;
	while (at <= text.length) {
		const slots = regexpMatch(program, text, at, sticky);
		if (slots[0] === -1) break;
		out += text.slice(kept, slots[0]);
		out += replace(text, slots);
		kept = slots[1];
		if (!global) break;
		at =
			slots[1] === slots[0]
				? slots[1] + step(text, slots[1], isUnicode(program))
				: slots[1];
	}
	return out + text.slice(kept);
}

/**
 * `text.match(regexp)` for a global one.
 * @param {i32} program a program
 * @param {string} text the text
 * @param {boolean} sticky whether each match starts where the last one ended
 * @returns {string[]} every match's text, none when nothing matched
 */
function regexpAll(program, text, sticky) {
	/** @type {Mutable<string[]>} */
	const found = [];
	let at = 0;
	while (at <= text.length) {
		const slots = regexpMatch(program, text, at, sticky);
		if (slots[0] === -1) break;
		found.push(text.slice(slots[0], slots[1]));
		at =
			slots[1] === slots[0]
				? slots[1] + step(text, slots[1], isUnicode(program))
				: slots[1];
	}
	return found;
}

/**
 * `text.split(regexp, limit)`, as the specification's `SplitMatcher` runs:
 * each piece, then what each group captured; one that did not take part
 * stops the program, where JavaScript puts `undefined`.
 * @param {i32} program a program
 * @param {string} text the text
 * @param {i32} limit how many pieces at most, `-1` for no limit
 * @returns {string[]} the pieces
 */
function regexpSplit(program, text, limit) {
	/** @type {Mutable<string[]>} */
	const pieces = [];
	if (limit === 0) return pieces;
	if (text.length === 0) {
		const slots = regexpMatch(program, text, 0, true);
		if (slots[0] === -1) pieces.push(text);
		return pieces;
	}
	let kept = 0;
	let at = 0;
	while (at < text.length) {
		const slots = regexpMatch(program, text, at, true);
		if (slots[0] === -1 || slots[1] === kept || slots[1] > text.length) {
			at += step(text, at, isUnicode(program));
			continue;
		}
		pieces.push(text.slice(kept, at));
		if (pieces.length === limit) return pieces;
		kept = slots[1];
		for (let slot = 2; slot < slots.length; slot += 2) {
			if (slots[slot] === -1) trap();
			pieces.push(text.slice(slots[slot], slots[slot + 1]));
			if (pieces.length === limit) return pieces;
		}
		at = kept;
	}
	pieces.push(text.slice(kept));
	return pieces;
}

module.exports = {
	ANCHORED,
	HEADER,
	OP_ANY,
	OP_ANY_BACK,
	OP_ANY_POINT,
	OP_BACKREF,
	OP_BACKREF_BACK,
	OP_BACKREF_FOLD,
	OP_CHAR,
	OP_CHAR_BACK,
	OP_CHECK,
	OP_CLASS,
	OP_CLASS_BACK,
	OP_CLASS_POINT,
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
	UNICODE,
	regexpAll,
	regexpMatch,
	regexpReplace,
	regexpReplaceWith,
	regexpSplit
};
