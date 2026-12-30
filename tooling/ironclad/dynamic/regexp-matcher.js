/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Runs the programs `regexps.js` makes. It goes on as far as it can, keeping on
 * a stack of its own what else it could have done and what it changed, and
 * comes back to the last of these when it cannot. A place in the text is its
 * address, `0` for none.
 */

/** @import { i32, i64 } from "../ironclad.d.ts" */

const { allocate, release } = require("../heap");
const {
	copyBytes,
	find16,
	find8,
	findPair16,
	findPair8,
	load16,
	load32,
	load64,
	load8,
	low32,
	store32,
	store64,
	trap
} = require("../memory");
const { stringLength } = require("../strings");
const { addRoots, textOf, undefinedValue } = require("./cells");
const { failStack } = require("./objects");
const {
	HEADER_CODE,
	HEADER_FIRST,
	HEADER_FRAME,
	HEADER_SCAN,
	HEADER_SECOND,
	HEADER_SLOTS,
	HEADER_UNICODE,
	OP_BOUNDARY,
	OP_BRANCH,
	OP_CHARACTER,
	OP_CHARACTERS,
	OP_CHARACTER_BACK,
	OP_CLASS,
	OP_CLASS_BACK,
	OP_CLEAR,
	OP_END,
	OP_FAIL,
	OP_JUMP,
	OP_LINE_END,
	OP_LINE_START,
	OP_LOOK,
	OP_LOOK_END,
	OP_LOOP,
	OP_LOOP_END,
	OP_LOOP_ENTER,
	OP_LOOP_HEAD,
	OP_MATCH,
	OP_NOT,
	OP_NOT_END,
	OP_POINT,
	OP_POINT_BACK,
	OP_REFERENCE,
	OP_REPEAT,
	OP_REPEAT_LAZY,
	OP_SAVE,
	OP_SPLIT,
	OP_START,
	REFERS_BACK,
	REFERS_FOLDED,
	REFERS_UNICODE,
	REGEXPS,
	SCAN_LINE,
	SCAN_PAIR,
	SCAN_SET,
	SCAN_START,
	foldPoint
} = require("./regexps");
const { sliceText } = require("./texts");

// `CHARACTERS` of `strings.js`.
const CHARACTERS = 12;

// The state's fields past those of `regexps.js`: the stack and its end, the
// groups and loops of the match being tried, then the last match found: where
// each group is in the text, and the text.
const STACK = 196;
const STACK_END = 200;
// Each block with how many bytes it has.
const FRAME = 204;
const RESULT = 212;
const RESULT_COUNT = 220;
const INPUT = 224;

// An entry of the stack: what it is in the two lowest bits of its first word,
// with an address, then two words of its own.
const ENTRY = 12;
const TO_GO_ON = 0;
const TO_RESTORE = 1;
const TO_REPEAT = 2;
const TO_REPEAT_LAZILY = 3;
const FIRST_STACK = 12288;
const KEPT_STACK = 196608;
const MOST_STACK = 100663296;

// A table's fields, in bytes: see `regexps.js`.
const COUNT = 32;
const AT_END = 36;
const HAS = 40;
const LACKS = 44;
const RANGES = 48;
const TOO_MANY = -1;
const LACKS_NONE = -2;

// The fields of a pattern's record.
const RECORD_PROGRAM = 32;

/**
 * @param {i32} table a table
 * @param {i32} unit a unit or a code point past the table's bits
 * @returns {boolean} whether it is in the table's ranges
 */
function isInRanges(table, unit) {
	const count = load32(table + COUNT);
	if (count === -1) return true;
	let low = 0;
	let high = count - 1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		const range = table + RANGES + middle * 8;
		if (unit < load32(range)) high = middle - 1;
		else if (unit > load32(range + 4)) low = middle + 1;
		else return true;
	}
	return false;
}

/**
 * @param {i32} table a table
 * @param {i32} unit a unit or a code point
 * @returns {boolean} whether it is in it
 */
function isIn(table, unit) {
	return unit < 256
		? ((load32(table + ((unit >> 3) & 28)) >> (unit & 31)) & 1) !== 0
		: isInRanges(table, unit);
}

/**
 * @param {i32} table a table
 * @param {i32} at a place in the text
 * @param {i32} end the text's end
 * @param {i32} mask the bits of a unit
 * @returns {boolean} whether the text can go on from there
 */
function fits(table, at, end, mask) {
	return at === end
		? load32(table + AT_END) !== 0
		: isIn(table, load16(at) & mask);
}

/**
 * @param {i32} at a place in a text, not its end
 * @param {i32} end the text's end
 * @param {i32} width how many bytes a unit takes
 * @returns {i32} how many bytes the code point there takes
 */
function pointBytes(at, end, width) {
	return width === 2 &&
		(load16(at) & 0xfc00) === 0xd800 &&
		at + 2 < end &&
		(load16(at + 2) & 0xfc00) === 0xdc00
		? 4
		: width;
}

/**
 * @param {i32} at a place in a text, not its start
 * @param {i32} start the text's start
 * @param {i32} width how many bytes a unit takes
 * @returns {i32} how many bytes the code point before it takes
 */
function pointBytesBefore(at, start, width) {
	return width === 2 &&
		(load16(at - 2) & 0xfc00) === 0xdc00 &&
		at - 4 >= start &&
		(load16(at - 4) & 0xfc00) === 0xd800
		? 4
		: width;
}

/**
 * @param {i32} at a place in a text
 * @param {i32} bytes how many bytes the code point there takes
 * @param {i32} mask the bits of a unit
 * @returns {i32} the code point
 */
function pointOf(at, bytes, mask) {
	const unit = load16(at) & mask;
	return bytes === 4
		? ((unit - 0xd800) << 10) + load16(at + 2) - 0xdc00 + 0x10000
		: unit;
}

/**
 * Looks for up to three units, eight one-byte ones at a time.
 * @param {i32} units them, a byte each
 * @param {i32} from a place in a text
 * @param {i32} stop where to stop
 * @param {i32} width how many bytes a unit takes
 * @returns {i32} the first place from there with one, `stop` for none
 */
function seekFew(units, from, stop, width) {
	const first = units & 0xff;
	const second = (units >> 8) & 0xff;
	const third = units >> 16;
	if (from >= stop) return stop;
	if (first === third) {
		const found =
			width === 1
				? find8(from, stop - from, first)
				: find16(from, (stop - from) >> 1, first);
		return found === -1 ? stop : from + found * width;
	}
	let at = from;
	if (width === 1) {
		const low = (BigInt(0x1010101) << BigInt(32)) | BigInt(0x1010101);
		const high = low << BigInt(7);
		const every = BigInt(-1);
		const one = BigInt(first) * low;
		const two = BigInt(second) * low;
		const three = BigInt(third) * low;
		while (at + 8 <= stop) {
			const word = load64(at);
			// A byte that equals one of them is zero in one of these, where taking one borrows.
			const left = word ^ one;
			const middle = word ^ two;
			const right = word ^ three;
			const zeros =
				((left - low) & (left ^ every)) |
				((middle - low) & (middle ^ every)) |
				((right - low) & (right ^ every));
			if ((zeros & high) !== BigInt(0)) break;
			at += 8;
		}
		while (at < stop) {
			const unit = load8(at);
			if (unit === first || unit === second || unit === third) return at;
			at++;
		}
		return stop;
	}
	while (at < stop) {
		const unit = load16(at);
		if (unit === first || unit === second || unit === third) return at;
		at += 2;
	}
	return stop;
}

/**
 * @param {i32} table a table
 * @param {i32} from a place in the text
 * @param {i32} stop where to stop
 * @param {i32} width how many bytes a unit takes
 * @param {i32} mask the bits of a unit
 * @returns {i32} the first place from there whose unit is not in the table, `stop` for none
 */
function skipUnits(table, from, stop, width, mask) {
	const lacks = load32(table + LACKS);
	if (lacks === LACKS_NONE) return stop;
	if (lacks !== TOO_MANY) return seekFew(lacks, from, stop, width);
	let at = from;
	while (at < stop) {
		const unit = load16(at) & mask;
		// Called here and in `isIn`, it stays a function, and that one is copied where it is used.
		if (unit > 255 ? !isInRanges(table, unit) : !isIn(table, unit)) break;
		at += width;
	}
	return at;
}

/**
 * @param {i32} table a table
 * @param {i32} from a place in the text
 * @param {i32} stop where to stop
 * @param {i32} width how many bytes a unit takes
 * @param {i32} mask the bits of a unit
 * @returns {i32} the first place from there whose unit is in the table, `stop` for none
 */
function seekUnit(table, from, stop, width, mask) {
	const has = load32(table + HAS);
	if (has !== TOO_MANY) return seekFew(has, from, stop, width);
	let at = from;
	while (at < stop && !isIn(table, load16(at) & mask)) at += width;
	return at;
}

/**
 * @param {i32} table a table
 * @param {i32} from a place in the text
 * @param {i32} end the text's end
 * @param {i32} most how many code points to step over at most, `-1` for any number
 * @param {i32} width how many bytes a unit takes
 * @param {i32} mask the bits of a unit
 * @returns {i32} the first place from there whose code point is not in the table
 */
function skipPoints(table, from, end, most, width, mask) {
	if (most === -1 && load32(table + LACKS) === LACKS_NONE) return end;
	let at = from;
	let left = most;
	while (left !== 0 && at < end) {
		const bytes = pointBytes(at, end, width);
		if (!isIn(table, pointOf(at, bytes, mask))) break;
		at += bytes;
		left--;
	}
	return at;
}

/**
 * Steps over units or code points of a table that have to be there.
 * @param {i32} table the table
 * @param {i32} from a place in the text
 * @param {i32} end the text's end
 * @param {i32} count how many
 * @param {i32} width how many bytes a unit takes
 * @param {i32} mask the bits of a unit
 * @param {boolean} isOfPoints whether they are code points
 * @returns {i32} the place after them, `0` when there are fewer
 */
function takeAll(table, from, end, count, width, mask, isOfPoints) {
	let at = from;
	for (let left = count; left > 0; left--) {
		if (at >= end) return 0;
		const bytes = isOfPoints ? pointBytes(at, end, width) : width;
		if (!isIn(table, pointOf(at, bytes, mask))) return 0;
		at += bytes;
	}
	return at;
}

/**
 * Where a greedy loop is left: the last place where the text can go on.
 * @param {i32} after what the text can go on with
 * @param {i32} from the last place it may be
 * @param {i32} floor the first one
 * @param {i32} end the text's end
 * @param {i32} width how many bytes a unit takes
 * @param {i32} mask the bits of a unit
 * @param {boolean} isOfPoints whether it steps by code points
 * @returns {i32} that place, `0` for none
 */
function lastExit(after, from, floor, end, width, mask, isOfPoints) {
	let at = from;
	while (at >= floor) {
		if (fits(after, at, end, mask)) return at;
		if (at === floor) return 0;
		at -= isOfPoints ? pointBytesBefore(at, floor, width) : width;
	}
	return 0;
}

/**
 * Where a lazy loop is left: the first place where the text can go on.
 * @param {i32} table what the loop steps over
 * @param {i32} after what the text can go on with
 * @param {i32} from the first place it may be
 * @param {i32} stop the last one
 * @param {i32} end the text's end
 * @param {i32} width how many bytes a unit takes
 * @param {i32} mask the bits of a unit
 * @param {boolean} isOfPoints whether it steps by code points
 * @returns {i32} that place, `0` for none
 */
function firstExit(table, after, from, stop, end, width, mask, isOfPoints) {
	let at = from;
	if (load32(table + LACKS) === LACKS_NONE) {
		at = seekUnit(after, at, stop, width, mask);
		return at < stop || fits(after, at, end, mask) ? at : 0;
	}
	for (;;) {
		if (fits(after, at, end, mask)) return at;
		if (at >= stop) return 0;
		const bytes = isOfPoints ? pointBytes(at, end, width) : width;
		if (!isIn(table, pointOf(at, bytes, mask))) return 0;
		at += bytes;
	}
}

/**
 * @param {i32} state the state
 * @param {i32} top the stack's top, its end
 * @returns {i32} the top once there is more room
 */
function growStack(state, top) {
	const stack = load32(state + STACK);
	const used = top - stack;
	if (used >= MOST_STACK) failStack();
	const bytes = used === 0 ? FIRST_STACK : used * 2;
	const grown = allocate(bytes);
	if (grown === 0) trap();
	if (stack !== 0) {
		copyBytes(grown, stack, used);
		release(stack);
	}
	store32(state + STACK, grown);
	store32(state + STACK_END, grown + bytes);
	return grown + used;
}

/**
 * @param {i32} state the state
 * @param {i32} top the stack's top
 * @param {i32} kind what the entry is, with an address
 * @param {i32} first its first word
 * @param {i32} second its second word
 * @returns {i32} the new top
 */
function pushEntry(state, top, kind, first, second) {
	const at = top === load32(state + STACK_END) ? growStack(state, top) : top;
	store32(at, kind);
	store32(at + 4, first);
	store32(at + 8, second);
	return at + ENTRY;
}

/**
 * Undoes what the entries from a place on changed.
 * @param {i32} from the place
 * @param {i32} top the stack's top
 * @returns {void}
 */
function undo(from, top) {
	let at = top;
	while (at > from) {
		at -= ENTRY;
		const kind = load32(at);
		if ((kind & 3) === TO_RESTORE) store32(kind - TO_RESTORE, load32(at + 4));
	}
}

/**
 * Drops what else a lookaround could have done, once it matched, but not what
 * undoes what it changed.
 * @param {i32} from where its entries start
 * @param {i32} top the stack's top
 * @returns {i32} the new top
 */
function keepRestores(from, top) {
	let kept = from;
	for (let at = from; at < top; at += ENTRY) {
		if ((load32(at) & 3) !== TO_RESTORE) continue;
		store32(kept, load32(at));
		store32(kept + 4, load32(at + 4));
		kept += ENTRY;
	}
	return kept;
}

/**
 * @param {i32} pc the instruction
 * @param {i32} frame the groups
 * @param {i32} at a place in the text
 * @param {i32} start the text's start
 * @param {i32} end its end
 * @param {i32} width how many bytes a unit takes
 * @param {i32} mask the bits of a unit
 * @returns {i32} where the text goes on past what the group took, `0` when that is not there
 */
function refer(pc, frame, at, start, end, width, mask) {
	const flags = load32(pc + 4);
	const count = load32(pc + 8);
	let from = 0;
	let to = 0;
	// Of the groups that share a name, one at most took something.
	for (let i = 0; i < count && (from === 0 || to === 0); i++) {
		const slot = frame + load32(pc + 12 + i * 4);
		from = load32(slot);
		to = load32(slot + 4);
	}
	if (from === 0 || to === 0) return at;
	const length = to - from;
	const isBackward = (flags & REFERS_BACK) !== 0;
	const other = isBackward ? at - length : at;
	if (other < start || other + length > end) return 0;
	const isFolded = (flags & REFERS_FOLDED) !== 0;
	const isUnicode = (flags & REFERS_UNICODE) !== 0;
	// No code point starts in the middle of a pair.
	if (
		isUnicode &&
		isBackward &&
		width === 2 &&
		other > start &&
		pointBytes(other - 2, end, width) === 4
	) {
		return 0;
	}
	let i = 0;
	while (i < length) {
		const bytes = isUnicode ? pointBytes(from + i, to, width) : width;
		const one = pointOf(from + i, bytes, mask);
		const two =
			isUnicode && pointBytes(other + i, end, width) !== bytes
				? -1
				: pointOf(other + i, bytes, mask);
		if (one !== two) {
			if (!isFolded || two === -1) return 0;
			if (foldPoint(one, isUnicode) !== foldPoint(two, isUnicode)) return 0;
		}
		i += bytes;
	}
	return isBackward ? other : other + length;
}

/**
 * @param {i32} unit a unit
 * @returns {boolean} whether it ends a line
 */
function endsLine(unit) {
	return unit === 10 || unit === 13 || unit === 0x2028 || unit === 0x2029;
}

/**
 * Tries to match at one place. Without a match, all it changed is undone.
 * @param {i32} program the program
 * @param {i32} frame the groups, then what the loops count
 * @param {i32} from the place
 * @param {i32} start the text's start
 * @param {i32} end its end
 * @param {i32} width how many bytes a unit takes
 * @param {i32} mask the bits of a unit
 * @returns {i32} where the match ends, `0` for none
 */
function matchAt(program, frame, from, start, end, width, mask) {
	const state = load32(REGEXPS);
	let pc = program + load32(program + HEADER_CODE * 4);
	let at = from;
	let top = load32(state + STACK);
	for (;;) {
		switch (load32(pc)) {
			case OP_MATCH:
				return at;
			case OP_CHARACTER:
				if (at === end || (load16(at) & mask) !== load32(pc + 4)) break;
				at += width;
				pc += 8;
				continue;
			case OP_CHARACTERS: {
				const count = load32(pc + 4);
				if (count > (end - at) >> (width - 1)) break;
				const next = pc + 8 + count * 4;
				let expected = pc + 8;
				while (expected !== next && (load16(at) & mask) === load32(expected)) {
					at += width;
					expected += 4;
				}
				if (expected !== next) break;
				pc = next;
				continue;
			}
			case OP_CLASS:
				if (at === end || !isIn(program + load32(pc + 4), load16(at) & mask)) {
					break;
				}
				at += width;
				pc += 8;
				continue;
			case OP_POINT: {
				if (at === end) break;
				const bytes = pointBytes(at, end, width);
				if (!isIn(program + load32(pc + 4), pointOf(at, bytes, mask))) break;
				at += bytes;
				pc += 8;
				continue;
			}
			case OP_CHARACTER_BACK:
				if (at === start || (load16(at - width) & mask) !== load32(pc + 4)) {
					break;
				}
				at -= width;
				pc += 8;
				continue;
			case OP_CLASS_BACK:
				if (
					at === start ||
					!isIn(program + load32(pc + 4), load16(at - width) & mask)
				) {
					break;
				}
				at -= width;
				pc += 8;
				continue;
			case OP_POINT_BACK: {
				if (at === start) break;
				const bytes = pointBytesBefore(at, start, width);
				if (!isIn(program + load32(pc + 4), pointOf(at - bytes, bytes, mask))) {
					break;
				}
				at -= bytes;
				pc += 8;
				continue;
			}
			case OP_SPLIT:
				top = pushEntry(state, top, pc + load32(pc + 8), at, 0);
				pc += 12;
				continue;
			case OP_JUMP:
				pc += load32(pc + 4);
				continue;
			case OP_BRANCH:
				if (!fits(program + load32(pc + 4), at, end, mask)) {
					pc += load32(pc + 8);
					continue;
				}
				if (load32(pc + 12) !== 0) {
					top = pushEntry(state, top, pc + load32(pc + 8), at, 0);
				}
				pc += 16;
				continue;
			case OP_SAVE: {
				const slot = frame + load32(pc + 4);
				top = pushEntry(state, top, slot + TO_RESTORE, load32(slot), 0);
				store32(slot, at);
				pc += 8;
				continue;
			}
			case OP_CLEAR: {
				const last = frame + load32(pc + 8);
				for (let slot = frame + load32(pc + 4); slot < last; slot += 4) {
					const held = load32(slot);
					if (held === 0) continue;
					top = pushEntry(state, top, slot + TO_RESTORE, held, 0);
					store32(slot, 0);
				}
				pc += 12;
				continue;
			}
			case OP_START:
				if (at !== start) break;
				pc += 4;
				continue;
			case OP_END:
				if (at !== end) break;
				pc += 4;
				continue;
			case OP_LINE_START:
				if (at !== start && !endsLine(load16(at - width) & mask)) break;
				pc += 4;
				continue;
			case OP_LINE_END:
				if (at !== end && !endsLine(load16(at) & mask)) break;
				pc += 4;
				continue;
			case OP_BOUNDARY: {
				const table = program + load32(pc + 4);
				const isBefore = at !== start && isIn(table, load16(at - width) & mask);
				const isAfter = at !== end && isIn(table, load16(at) & mask);
				if ((isBefore === isAfter) !== (load32(pc + 8) !== 0)) break;
				pc += 12;
				continue;
			}
			case OP_REFERENCE: {
				const next = refer(pc, frame, at, start, end, width, mask);
				if (next === 0) break;
				at = next;
				pc += 12 + load32(pc + 8) * 4;
				continue;
			}
			case OP_LOOP: {
				const count = frame + load32(pc + 4);
				top = pushEntry(state, top, count + TO_RESTORE, load32(count), 0);
				store32(count, 0);
				pc += 8;
				continue;
			}
			case OP_LOOP_HEAD: {
				const count = load32(frame + load32(pc + 4));
				const maximum = load32(pc + 12);
				const exit = pc + load32(pc + 20);
				const enter = pc + 24;
				if (count < load32(pc + 8)) {
					pc = enter;
				} else if (maximum !== -1 && count >= maximum) {
					pc = exit;
				} else if (load32(pc + 16) === 0) {
					top = pushEntry(state, top, exit, at, 0);
					pc = enter;
				} else {
					top = pushEntry(state, top, enter, at, 0);
					pc = exit;
				}
				continue;
			}
			case OP_LOOP_ENTER: {
				const count = frame + load32(pc + 4);
				const held = load32(count);
				top = pushEntry(state, top, count + TO_RESTORE, held, 0);
				store32(count, held + 1);
				top = pushEntry(
					state,
					top,
					count + 4 + TO_RESTORE,
					load32(count + 4),
					0
				);
				store32(count + 4, at);
				const last = frame + load32(pc + 12);
				for (let slot = frame + load32(pc + 8); slot < last; slot += 4) {
					const place = load32(slot);
					if (place === 0) continue;
					top = pushEntry(state, top, slot + TO_RESTORE, place, 0);
					store32(slot, 0);
				}
				pc += 16;
				continue;
			}
			case OP_LOOP_END: {
				// Past the least it has to do, an iteration has to match something.
				const count = frame + load32(pc + 4);
				if (load32(count + 4) === at && load32(count) > load32(pc + 8)) break;
				pc += load32(pc + 12);
				continue;
			}
			case OP_LOOK: {
				const register = frame + load32(pc + 4);
				store32(register, top - load32(state + STACK));
				store32(register + 4, at);
				pc += 12;
				continue;
			}
			case OP_LOOK_END: {
				const register = frame + load32(pc + 4);
				const height = load32(state + STACK) + load32(register);
				top = load32(pc + 8) === 0 ? height : keepRestores(height, top);
				at = load32(register + 4);
				pc += 12;
				continue;
			}
			case OP_NOT:
				store32(frame + load32(pc + 4), top - load32(state + STACK));
				top = pushEntry(state, top, pc + load32(pc + 8), at, 0);
				pc += 12;
				continue;
			case OP_NOT_END: {
				const height = load32(state + STACK) + load32(frame + load32(pc + 4));
				undo(height, top);
				top = height;
				break;
			}
			case OP_REPEAT: {
				const table = program + load32(pc + 4);
				const minimum = load32(pc + 8);
				const maximum = load32(pc + 12);
				const flags = load32(pc + 20);
				const isOfPoints = (flags & 2) !== 0 && width === 2;
				let floor = at;
				let last = at;
				if (isOfPoints) {
					floor = takeAll(table, at, end, minimum, width, mask, true);
					if (floor === 0) break;
					last = skipPoints(
						table,
						floor,
						end,
						maximum === -1 ? -1 : maximum - minimum,
						width,
						mask
					);
				} else {
					const room = (end - at) >> (width - 1);
					if (minimum > room) break;
					const stop =
						maximum === -1 || maximum >= room ? end : at + maximum * width;
					last = skipUnits(table, at, stop, width, mask);
					floor = at + minimum * width;
					if (last < floor) break;
				}
				if ((flags & 1) === 0 && last !== floor) {
					const after = program + load32(pc + 16);
					last = lastExit(after, last, floor, end, width, mask, isOfPoints);
					if (last === 0) break;
					if (last !== floor) {
						top = pushEntry(state, top, pc + TO_REPEAT, last, floor);
					}
				}
				at = last;
				pc += 24;
				continue;
			}
			case OP_REPEAT_LAZY: {
				const table = program + load32(pc + 4);
				const minimum = load32(pc + 8);
				const maximum = load32(pc + 12);
				const isOfPoints = (load32(pc + 20) & 2) !== 0 && width === 2;
				const room = (end - at) >> (width - 1);
				if (minimum > room) break;
				const stop =
					maximum === -1 || maximum >= room ? end : at + maximum * width;
				const first = takeAll(table, at, end, minimum, width, mask, isOfPoints);
				if (first === 0) break;
				const next = firstExit(
					table,
					program + load32(pc + 16),
					first,
					stop,
					end,
					width,
					mask,
					isOfPoints
				);
				if (next === 0) break;
				if (next < stop) {
					top = pushEntry(state, top, pc + TO_REPEAT_LAZILY, next, stop);
				}
				at = next;
				pc += 24;
				continue;
			}
			case OP_FAIL:
				break;
			default:
				trap();
		}
		// It cannot go on here: back to the last choice.
		const base = load32(state + STACK);
		for (;;) {
			if (top === base) return 0;
			top -= ENTRY;
			const entry = load32(top);
			const kind = entry & 3;
			if (kind === TO_RESTORE) {
				store32(entry - TO_RESTORE, load32(top + 4));
				continue;
			}
			at = load32(top + 4);
			if (kind === TO_GO_ON) {
				pc = entry;
				break;
			}
			const loop = entry - kind;
			const table = program + load32(loop + 4);
			const after = program + load32(loop + 16);
			const isOfPoints = (load32(loop + 20) & 2) !== 0 && width === 2;
			const limit = load32(top + 8);
			let next = 0;
			if (kind === TO_REPEAT) {
				const before =
					at - (isOfPoints ? pointBytesBefore(at, limit, width) : width);
				next = lastExit(after, before, limit, end, width, mask, isOfPoints);
			} else {
				const bytes = isOfPoints ? pointBytes(at, end, width) : width;
				if (isIn(table, pointOf(at, bytes, mask))) {
					next = firstExit(
						table,
						after,
						at + bytes,
						limit,
						end,
						width,
						mask,
						isOfPoints
					);
				}
			}
			if (next === 0) continue;
			at = next;
			// The entry stays, for the place after this one.
			if (next !== limit) {
				store32(top + 4, next);
				top += ENTRY;
			}
			pc = loop + 24;
			break;
		}
	}
}

/**
 * @param {i32} at the field of a block of the state
 * @param {i32} bytes how many bytes it has to have
 * @returns {i32} the block
 */
function roomFor(at, bytes) {
	const field = load32(REGEXPS) + at;
	if (load32(field + 4) < bytes) {
		const old = load32(field);
		if (old !== 0) release(old);
		const block = allocate(bytes * 2);
		if (block === 0) trap();
		store32(field, block);
		store32(field + 4, bytes * 2);
	}
	return load32(field);
}

/**
 * Looks for a match, whose groups `matchEdge` then gives.
 * @param {i64} record a pattern's record
 * @param {i64} input the text, a string
 * @param {i32} from where to start
 * @param {boolean} isSticky whether it has to match there
 * @returns {boolean} whether there is one
 */
function findMatch(record, input, from, isSticky) {
	const isFound = search(record, input, from, isSticky);
	const state = load32(REGEXPS);
	const stack = load32(state + STACK);
	if (load32(state + STACK_END) - stack > KEPT_STACK) {
		release(stack);
		store32(state + STACK, 0);
		store32(state + STACK_END, 0);
	}
	return isFound;
}

/**
 * Looks for a match, and keeps it.
 * @param {i64} record a pattern's record
 * @param {i64} input the text, a string
 * @param {i32} from where to start
 * @param {boolean} isSticky whether it has to match there
 * @returns {boolean} whether there is one
 */
function search(record, input, from, isSticky) {
	const program = low32(load64(low32(record) + RECORD_PROGRAM)) + 8;
	const text = textOf(input);
	const width = load8(text + 8);
	const mask = width === 1 ? 0xff : 0xffff;
	const start = text + CHARACTERS;
	const end = start + stringLength(text) * width;
	const isUnicode = width === 2 && load32(program + HEADER_UNICODE * 4) !== 0;
	const bytes = load32(program + HEADER_FRAME * 4) * 4;
	const frame = roomFor(FRAME, bytes);
	for (let slot = 0; slot < bytes; slot += 4) store32(frame + slot, 0);
	const scan = isSticky ? 0 : load32(program + HEADER_SCAN * 4);
	const first = load32(program + HEADER_FIRST * 4);
	const second = load32(program + HEADER_SECOND * 4);
	let at = start + from * width;
	// Between the halves of a pair, a match starts before both.
	if (
		isUnicode &&
		at < end &&
		at > start &&
		pointBytesBefore(at + 2, start, 2) === 4
	) {
		at -= 2;
	}
	if (scan === SCAN_START && at !== start) return false;
	const state = load32(REGEXPS);
	for (;;) {
		if (scan === SCAN_SET) {
			at = seekUnit(program + first, at, end, width, mask);
			if (at === end) return false;
		} else if (scan === SCAN_PAIR) {
			const count = ((end - at) >> (width - 1)) - 1;
			if (count < 1 || first > mask || second > mask) return false;
			const found =
				width === 1
					? findPair8(at, count, first, second)
					: findPair16(at, count, first, second);
			if (found === -1) return false;
			at += found * width;
		} else if (scan === SCAN_LINE) {
			while (
				at !== start &&
				at !== end &&
				!endsLine(load16(at - width) & mask)
			) {
				at += width;
			}
		}
		const last = matchAt(program, frame, at, start, end, width, mask);
		if (last !== 0) {
			keepMatch(program, frame, at, last, start, width);
			store64(state + INPUT, input);
			return true;
		}
		if (isSticky || scan === SCAN_START || at === end) return false;
		at += isUnicode ? pointBytes(at, end, width) : width;
	}
}

/**
 * Keeps where a match and its groups are.
 * @param {i32} program the program
 * @param {i32} frame its groups
 * @param {i32} from where the match starts
 * @param {i32} to where it ends
 * @param {i32} start the text's start
 * @param {i32} width how many bytes a unit takes
 * @returns {void}
 */
function keepMatch(program, frame, from, to, start, width) {
	const state = load32(REGEXPS);
	const shift = width - 1;
	const count = load32(program + HEADER_SLOTS * 4);
	const result = roomFor(RESULT, count * 4);
	store32(frame, from);
	store32(frame + 4, to);
	for (let i = 0; i < count; i += 2) {
		const first = load32(frame + i * 4);
		const last = load32(frame + i * 4 + 4);
		const isIn = first !== 0 && last !== 0;
		store32(result + i * 4, isIn ? (first - start) >> shift : -1);
		store32(result + i * 4 + 4, isIn ? (last - start) >> shift : -1);
	}
	if (load32(state + RESULT_COUNT) === 0) {
		store64(state + INPUT, undefinedValue());
		addRoots(state + INPUT, 1);
	}
	store32(state + RESULT_COUNT, count);
}

/**
 * @param {i32} index twice a group's number, plus one for its end
 * @returns {i32} where it is in the text of the last match, `-1` for a group that took no part or is not there
 */
function matchEdge(index) {
	const state = load32(REGEXPS);
	if (state === 0 || index >= load32(state + RESULT_COUNT)) return -1;
	return load32(load32(state + RESULT) + index * 4);
}

/**
 * @returns {i32} how many groups the last match had, the whole match being one; `0` before any
 */
function matchGroups() {
	const state = load32(REGEXPS);
	return state === 0 ? 0 : load32(state + RESULT_COUNT) >> 1;
}

/**
 * @returns {i64} the text of the last match
 */
function matchInput() {
	return matchGroups() === 0
		? undefinedValue()
		: load64(load32(REGEXPS) + INPUT);
}

/**
 * @param {i32} group a group's number
 * @returns {i64} what it took in the last match, `undefined` when it took no part
 */
function matchText(group) {
	const from = matchEdge(group * 2);
	return from === -1
		? undefinedValue()
		: sliceText(matchInput(), from, matchEdge(group * 2 + 1));
}

module.exports = {
	findMatch,
	matchEdge,
	matchGroups,
	matchInput,
	matchText,
	roomFor
};
