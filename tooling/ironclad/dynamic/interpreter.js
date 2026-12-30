/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Runs the code `bytecode.js` writes for functions made from strings, in the
 * runtime's own subset. Such a function is an ordinary one: its place in the
 * table is the trampoline of `index.js`, which runs `interpret` and hands what
 * that throws to `catchInterpreted`. Its frame is on the stack compiled code
 * uses, so the collector finds every value it holds.
 */

/** @import { i32, i64 } from "../ironclad.d.ts" */

const {
	callFunction,
	copyBytes,
	load32,
	load64,
	low32,
	store32,
	store64,
	throwValue,
	trap
} = require("../memory");
const { bigIntOfText } = require("./bigints");
const {
	CALL_RECORD,
	GAP,
	INTERPRETER,
	STACK_BASE,
	STACK_LIMIT,
	STACK_TOP,
	TAG_EMPTY,
	TAG_INTERNAL,
	TAG_OBJECT,
	collect,
	collectIsDue,
	flagsOf,
	fromBoolean,
	fromInt,
	fromNumber,
	holeValue,
	intern,
	isNullish,
	isNumber,
	isObject,
	isString,
	newScope,
	nullValue,
	numberOf,
	pack,
	tagOf,
	takeRoom,
	touch,
	undefinedValue
} = require("./cells");
const {
	addPrivate,
	callHook,
	classPrototype,
	construct,
	dataOf,
	defineData,
	deleteProperty,
	extraOf,
	fail,
	failStack,
	foundValue,
	functionIndex,
	getFrom,
	getOwn,
	getPrivate,
	getPrototype,
	has,
	intrinsic,
	isCallable,
	linkClass,
	mapArgument,
	newArray,
	newFunction,
	newObject,
	newPlain,
	newPrivate,
	protect,
	push,
	setExtra,
	setPrivate,
	toKey,
	toObject,
	unprotect
} = require("./objects");
const {
	add,
	arithmetic,
	compare,
	getValue,
	instanceOf,
	isIn,
	join,
	looseEquals,
	remainder,
	setValue,
	strictEquals,
	superOf,
	toBoolean,
	toInt32,
	toNumber,
	toNumeric,
	toPropertyKey,
	toText,
	typeOf,
	unary
} = require("./operators");
const { newRegExp } = require("./regexp-results");
const { compilePattern } = require("./regexps");
const {
	addPrivateAccessor,
	callArray,
	callSpread,
	checkReady,
	checkThis,
	closeIterator,
	constructArray,
	copyProperties,
	defineField,
	defineMember,
	deleteValue,
	failCall,
	getSuper,
	isPrivateIn,
	isStillIn,
	iteratorMethod,
	iteratorTarget,
	keyFor,
	newCoroutine,
	nextScope,
	orUndefined,
	pushHole,
	restArray,
	restOf,
	returnOf,
	setLiteralPrototype,
	setSuper,
	skipItem,
	sloppyThis,
	spread,
	startIterator,
	startSlowIterator,
	stepIterator
} = require("./runtime");

const GLOBAL_OBJECT = 8;
const GLOBAL_LEXICALS = 16;
const FAIL_UNINITIALIZED = 8;
const FAIL_NOT_DEFINED = 9;
// An empty value on the stack that says a call only starts a coroutine.
const STARTING = 9;

// A function's code, a scope whose slots hold: its source, where its words
// start and how many registers it has, its length and flags, what starts it as
// a coroutine and how many handlers it has, where its source starts and ends,
// how many of its constants its frame holds, then the constants and the words.
const CODE_SOURCE = 16;
const CODE_WORDS = 24;
const CODE_REGISTERS = 28;
const CODE_LENGTH = 32;
const CODE_FLAGS = 36;
const CODE_STARTER = 40;
const CODE_HANDLERS = 44;
const CODE_START = 48;
const CODE_END = 52;
const CODE_FRAMED = 56;
const CODE_CONSTANTS = 64;
const CODE_FIELDS = 6;
// A handler: the instructions it covers, where it starts, and what it takes.
const HANDLER_SIZE = 16;

// A frame: its code, function, `this` and `new.target`; its arguments; the
// instruction it is at; its scope and its coroutine; then the registers, which
// instructions name by their distance from the first one, in bytes.
const FRAME_CODE = 0;
const FRAME_CALLEE = 8;
const FRAME_RECEIVER = 16;
const FRAME_NEW_TARGET = 24;
const FRAME_ARGS = 32;
const FRAME_COUNT = 36;
const FRAME_PLACE = 40;
const FRAME_SCOPE = 48;
const FRAME_STATE = 56;
const REGISTERS = 64;
// Of a function written outside strict mode: see `objects.js`.
const IS_SLOPPY = 1024;
// At least this much, so the stack in memory ends before the engine's own.
const SMALLEST_FRAME = 384;

// A function's cell, a scope's, and a coroutine's: see `emit.js`.
const FUNCTION_SCOPE = 44;
const SCOPE_PARENT = 8;
const SCOPE_SLOTS = 16;
const STATE_PLACE = 16;
const STATE_CALLEE = 24;
const STATE_THIS = 32;
const STATE_ARGS = 40;
const STATE_MODE = 48;
const STATE_VALUE = 56;
const STATE_STOP = 64;
const STATE_FRAME = 72;
const OBJECT_ELEMENTS = 20;

/**
 * Keeps the code of a function.
 * @param {i64} source the text its source is in, `undefined` for none
 * @param {i64} constants an array of its constants
 * @param {i64} words an array of its handlers and instructions, as integers
 * @param {i64} fields an array of its registers, length, flags, starter, handlers, start, end and framed constants
 * @returns {i64} the code
 */
function newCode(source, constants, words, fields) {
	const constantCount = numberOf(dataOf(constants)) | 0;
	const wordCount = numberOf(dataOf(words)) | 0;
	const code = newScope(
		0,
		CODE_FIELDS + constantCount + ((wordCount + 1) >> 1),
		fromInt(0)
	);
	const field = load32(low32(fields) + OBJECT_ELEMENTS);
	const at = CODE_CONSTANTS + constantCount * 8;
	store64(code + CODE_SOURCE, source);
	store32(code + CODE_WORDS, at);
	store32(code + CODE_REGISTERS, numberOf(load64(field)) | 0);
	store32(code + CODE_LENGTH, numberOf(load64(field + 8)) | 0);
	store32(code + CODE_FLAGS, numberOf(load64(field + 16)) | 0);
	store32(code + CODE_STARTER, numberOf(load64(field + 24)) | 0);
	store32(code + CODE_HANDLERS, numberOf(load64(field + 32)) | 0);
	store32(code + CODE_START, numberOf(load64(field + 40)) | 0);
	store32(code + CODE_END, numberOf(load64(field + 48)) | 0);
	store32(code + CODE_FRAMED, numberOf(load64(field + 56)) | 0);
	const constant = load32(low32(constants) + OBJECT_ELEMENTS);
	for (let i = 0; i < constantCount; i++) {
		const value = load64(constant + i * 8);
		store64(
			code + CODE_CONSTANTS + i * 8,
			isString(value) ? intern(value) : value
		);
	}
	const word = load32(low32(words) + OBJECT_ELEMENTS);
	for (let i = 0; i < wordCount; i++) {
		store32(code + at + i * 4, numberOf(load64(word + i * 8)) | 0);
	}
	return pack(TAG_INTERNAL, code);
}

/**
 * Makes a function that `interpret` runs.
 * @param {i64} code its code
 * @param {i64} scope the variables it closes over, the number `0` for none
 * @param {i64} name its name
 * @returns {i64} the function
 */
function newInterpreted(code, scope, name) {
	const cell = low32(code);
	return newFunction(
		load32(INTERPRETER),
		newScope(low32(scope), 1, code),
		name,
		load32(cell + CODE_LENGTH),
		load32(cell + CODE_FLAGS)
	);
}

/**
 * @param {i64} callee a function of the program
 * @returns {i64} its code when it was made from a string, else `undefined`
 */
function interpretedCode(callee) {
	const cell = low32(callee);
	return isCallable(callee) && functionIndex(cell) === load32(INTERPRETER)
		? load64(load32(cell + FUNCTION_SCOPE) + SCOPE_SLOTS)
		: undefinedValue();
}

/**
 * @param {i64} code a function's code
 * @returns {i64} the text its source is in, `undefined` for none
 */
function sourceOfCode(code) {
	return load64(low32(code) + CODE_SOURCE);
}

/**
 * @param {i64} code a function's code
 * @param {boolean} isEnd whether to give where its source ends, else where it starts
 * @returns {i32} the place in the text
 */
function edgeOfCode(code, isEnd) {
	return load32(low32(code) + (isEnd ? CODE_END : CODE_START));
}

/**
 * @param {i64} code a function's code
 * @param {i32} index which of its constants, from the last one on
 * @returns {i64} that one
 */
function tailOfCode(code, index) {
	const cell = low32(code);
	return load64(cell + load32(cell + CODE_WORDS) - (index + 1) * 8);
}

/**
 * @param {i32} frame a frame, or a copy of one
 * @returns {i32} which word of its code it is at
 */
function placeInCode(frame) {
	const code = load32(frame + FRAME_CODE);
	return (
		(load32(frame + FRAME_PLACE) -
			code -
			load32(code + CODE_WORDS) -
			load32(code + CODE_HANDLERS) * HANDLER_SIZE) >>
		2
	);
}

/**
 * @param {i64} state a coroutine of an interpreted function
 * @returns {i32} which word of its code it stopped at
 */
function placeOfWait(state) {
	return placeInCode(low32(state) + STATE_FRAME);
}

/**
 * @param {i32} code a function's code
 * @returns {i32} how many bytes its frame takes
 */
function frameSize(code) {
	const size = REGISTERS + load32(code + CODE_REGISTERS) * 8;
	return size < SMALLEST_FRAME ? SMALLEST_FRAME : size;
}

/**
 * Finds the last call of a function that has not returned. A program whose
 * source asks for one leaves a record of each call.
 * @param {i64} callee the function
 * @param {boolean} isCaller whether what called it is wanted, not its arguments
 * @returns {i64} the function that did, or an array of them; `null` when nothing tells
 */
function findCall(callee, isCaller) {
	const top = load32(STACK_TOP);
	let at = load32(STACK_BASE);
	let args = 0;
	let count = -1;
	let caller = nullValue();
	let last = nullValue();
	let around = nullValue();
	while (at < top) {
		const word = load64(at);
		const next = load64(at + 8);
		const isInterpreted =
			tagOf(word) === TAG_INTERNAL && interpretedCode(next) === word;
		if (isInterpreted || word === pack(TAG_EMPTY, CALL_RECORD)) {
			if (next === callee) {
				args = isInterpreted
					? load32(at + FRAME_ARGS)
					: numberOf(load64(at + 16)) | 0;
				count = isInterpreted
					? load32(at + FRAME_COUNT)
					: numberOf(load64(at + 24)) | 0;
				caller = last;
			}
			// What a direct `eval` runs is part of what called that.
			if (extraOf(next) !== fromBoolean(true)) around = next;
			last = around;
			at += isInterpreted ? frameSize(low32(word)) : 40;
		} else {
			// Past a gap it is the runtime that calls.
			if (tagOf(word) === TAG_EMPTY && low32(word) > GAP) {
				at += low32(word) - GAP;
				last = nullValue();
			}
			at += 8;
		}
	}
	if (count === -1) return nullValue();
	if (!isCaller) return newArray(count, args);
	return isCallable(caller) && (flagsOf(low32(caller)) & IS_SLOPPY) !== 0
		? caller
		: nullValue();
}

/**
 * Lists the calls that leave a record, the ones made first at the start: those
 * of interpreted functions, and of a program that asks for them.
 * @returns {i64} an array: for each its function, what that was called on and the instruction it is at; `undefined` instead for one that only starts a coroutine
 */
function callRecords() {
	const top = load32(STACK_TOP);
	let at = load32(STACK_BASE);
	const list = newArray(0, 0);
	const before = protect(list);
	while (at < top) {
		const word = load64(at);
		const callee = load64(at + 8);
		if (tagOf(word) === TAG_INTERNAL && interpretedCode(callee) === word) {
			push(list, callee);
			push(list, load64(at + FRAME_RECEIVER));
			push(list, fromInt(placeInCode(at)));
			at += frameSize(low32(word));
		} else if (word === pack(TAG_EMPTY, CALL_RECORD)) {
			push(list, callee);
			push(list, load64(at + 32));
			push(list, undefinedValue());
			at += 40;
		} else {
			if (word === pack(TAG_EMPTY, STARTING)) {
				push(list, undefinedValue());
				push(list, undefinedValue());
				push(list, undefinedValue());
			}
			at +=
				tagOf(word) === TAG_EMPTY && low32(word) > GAP
					? low32(word) - GAP + 8
					: 8;
		}
	}
	unprotect(before);
	return list;
}

/**
 * Sets up the frame of a call, or puts back that of a coroutine that goes on.
 * @param {i32} callee the function
 * @param {i64} receiver what `this` is
 * @param {i64} newTarget what `new.target` is, or the coroutine that goes on
 * @param {i32} count how many arguments there are
 * @param {i32} args where they are
 * @returns {i32} the frame, `0` for a call that `startInterpreted` takes
 */
function enterInterpreted(callee, receiver, newTarget, count, args) {
	const holder = load32(callee + FUNCTION_SCOPE);
	const held = load64(holder + SCOPE_SLOTS);
	const code = low32(held);
	const isResumed = tagOf(newTarget) === TAG_INTERNAL;
	if (!isResumed && load32(code + CODE_STARTER) !== 0) return 0;
	const frame = load32(STACK_TOP);
	const size = frameSize(code);
	if (!takeRoom(size, true)) failStack();
	if (frame + size > load32(STACK_LIMIT)) {
		takeRoom(size, false);
		failStack();
	}
	const state = low32(newTarget);
	const words =
		code +
		load32(code + CODE_WORDS) +
		load32(code + CODE_HANDLERS) * HANDLER_SIZE;
	if (isResumed && numberOf(load64(state + STATE_PLACE)) !== 0) {
		copyBytes(frame, state + STATE_FRAME, size);
	} else {
		store64(frame + FRAME_CODE, held);
		store64(
			frame + FRAME_CALLEE,
			isResumed ? load64(state + STATE_CALLEE) : pack(TAG_OBJECT, callee)
		);
		store64(
			frame + FRAME_RECEIVER,
			isResumed ? load64(state + STATE_THIS) : receiver
		);
		store64(frame + FRAME_NEW_TARGET, isResumed ? undefinedValue() : newTarget);
		store64(frame + FRAME_PLACE, fromInt(0));
		store32(frame + FRAME_PLACE, words);
		store64(
			frame + FRAME_SCOPE,
			pack(TAG_INTERNAL, load32(holder + SCOPE_PARENT))
		);
		const registers = load32(code + CODE_REGISTERS);
		const framed = load32(code + CODE_FRAMED);
		const first = REGISTERS + (registers - framed) * 8;
		for (let at = REGISTERS; at < first; at += 8) {
			store64(frame + at, undefinedValue());
		}
		copyBytes(frame + first, code + CODE_CONSTANTS, framed * 8);
		for (let at = REGISTERS + registers * 8; at < size; at += 8) {
			store64(frame + at, undefinedValue());
		}
	}
	store64(frame + FRAME_STATE, isResumed ? newTarget : undefinedValue());
	store32(frame + FRAME_ARGS, args);
	store32(frame + FRAME_COUNT, count);
	if (isResumed) {
		const list = low32(load64(state + STATE_ARGS));
		store32(frame + FRAME_ARGS, load32(list + OBJECT_ELEMENTS));
		store32(
			frame + FRAME_COUNT,
			numberOf(dataOf(load64(state + STATE_ARGS))) | 0
		);
		if (numberOf(load64(state + STATE_PLACE)) !== 0) {
			// It goes on past the instruction it stopped at.
			const at = load32(frame + FRAME_PLACE);
			store64(frame + REGISTERS + load32(at + 4), load64(state + STATE_VALUE));
			store32(frame + FRAME_PLACE, at + 16);
		}
	}
	store32(STACK_TOP, frame + size);
	if (collectIsDue()) collect();
	return frame;
}

/**
 * Calls a generator or an async function: makes its coroutine, which the
 * library then runs.
 * @param {i32} callee the function
 * @param {i64} receiver what `this` is
 * @param {i32} count how many arguments there are
 * @param {i32} args where they are
 * @returns {i64} what the call gives
 */
function startInterpreted(callee, receiver, count, args) {
	const code = low32(load64(load32(callee + FUNCTION_SCOPE) + SCOPE_SLOTS));
	// Its trampoline is on the engine's stack without a frame here.
	const top = protect(pack(TAG_EMPTY, STARTING));
	const started = callHook(
		load32(code + CODE_STARTER),
		1,
		newCoroutine(
			pack(TAG_OBJECT, callee),
			receiver,
			count,
			args,
			frameSize(code) >> 3
		),
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
	unprotect(top);
	return started;
}

/**
 * Takes what an instruction of a frame threw to the handler around it.
 * @param {i32} frame the frame
 * @param {i64} thrown the value
 * @returns {boolean} whether it has one, where it then goes on
 */
function catchInterpreted(frame, thrown) {
	const code = low32(load64(frame + FRAME_CODE));
	const handlers = code + load32(code + CODE_WORDS);
	const count = load32(code + CODE_HANDLERS);
	const words = handlers + count * HANDLER_SIZE;
	const place = load32(frame + FRAME_PLACE) - words;
	for (let i = 0; i < count; i++) {
		const handler = handlers + i * HANDLER_SIZE;
		if (place >= load32(handler) && place < load32(handler + 4)) {
			store32(STACK_TOP, frame + frameSize(code));
			store32(frame + FRAME_PLACE, words + load32(handler + 8));
			store64(frame + REGISTERS + load32(handler + 12), thrown);
			return true;
		}
	}
	leaveFrame(frame, code);
	return false;
}

/**
 * @param {i32} frame a frame that is done with
 * @param {i32} code its function's code
 * @returns {void}
 */
function leaveFrame(frame, code) {
	takeRoom(frameSize(code), false);
	store32(STACK_TOP, frame);
}

/**
 * @param {i32} scope a scope's cell
 * @param {i32} hops how many above it
 * @returns {i32} the cell that many above
 */
function scopeAbove(scope, hops) {
	let cell = scope;
	for (let i = 0; i < hops; i++) cell = load32(cell + SCOPE_PARENT);
	return cell;
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether a condition takes it as true
 */
function isTrue(value) {
	return (
		value === fromBoolean(true) ||
		(value !== fromBoolean(false) && toBoolean(value))
	);
}

/**
 * @param {i32} which `1` to `4` as `compare` numbers them, `5` for `===`, `6` for `!==`, `7` for `==`, `8` for `!=`, `9` for `in`, `10` for `instanceof`
 * @param {i64} left a value
 * @param {i64} right another
 * @returns {boolean} whether it holds
 */
function holds(which, left, right) {
	if (which < 5) return compare(which, left, right);
	if (which === 5) return strictEquals(left, right);
	if (which === 6) return !strictEquals(left, right);
	if (which === 7) return looseEquals(left, right);
	if (which === 8) return !looseEquals(left, right);
	return which === 9 ? isIn(left, right) : instanceOf(left, right);
}

/**
 * @param {i64} name a global variable's name
 * @returns {i64} its value, the hole for none
 */
function readGlobal(name) {
	const lexicals = intrinsic(GLOBAL_LEXICALS);
	if (isObject(lexicals) && getOwn(lexicals, name)) {
		if (foundValue() === holeValue()) {
			fail(FAIL_UNINITIALIZED, name, undefinedValue());
		}
		return foundValue();
	}
	const global = intrinsic(GLOBAL_OBJECT);
	return has(global, name) ? getFrom(global, name, global) : holeValue();
}

/**
 * Calls a function of the runtime, numbered as `RUNTIME_CALLS` of
 * `bytecode.js` lists them.
 * @param {i32} which the function
 * @param {i32} at where its arguments are
 * @returns {i64} what it returned
 */
function callRuntime(which, at) {
	const first = load64(at);
	const second = load64(at + 8);
	const third = load64(at + 16);
	switch (which) {
		case 0: // addPrivate
			addPrivate(first, second, third, numberOf(load64(at + 24)) | 0);
			break;
		case 1: // addPrivateAccessor
			addPrivateAccessor(
				first,
				second,
				third,
				numberOf(load64(at + 24)) | 0,
				numberOf(load64(at + 32)) | 0
			);
			break;
		case 2: // bigIntOfText
			return bigIntOfText(first);
		case 3: // callArray
			return callArray(first, second, third);
		case 4: // checkReady
			return checkReady(first, second);
		case 5: // checkThis
			return checkThis(first);
		case 6: // classPrototype
			return classPrototype(first);
		case 7: // closeIterator
			closeIterator(first, numberOf(second) | 0);
			break;
		case 8: // compilePattern
			return compilePattern(first, second);
		case 9: // constructArray
			return constructArray(first, second, third);
		case 10: // copyProperties
			copyProperties(first, second, third);
			break;
		case 11: // defineData
			return fromBoolean(
				defineData(first, second, third, numberOf(load64(at + 24)) | 0)
			);
		case 12: // defineField
			defineField(first, second, third);
			break;
		case 13: // defineMember
			defineMember(
				first,
				second,
				numberOf(third) | 0,
				load64(at + 24),
				load64(at + 32)
			);
			break;
		case 14: // deleteProperty
			return fromBoolean(
				deleteProperty(first, toKey(second), numberOf(third) | 0)
			);
		case 15: // deleteValue
			return fromBoolean(deleteValue(first, second, numberOf(third) | 0));
		case 16: // fail
			fail(numberOf(first) | 0, second, third);
			break;
		case 17: // get
			return getValue(first, second);
		case 18: // getPrivate
			return getPrivate(first, second);
		case 19: // getPrototype
			return getPrototype(first);
		case 20: // getSuper
			return getSuper(first, toKey(second), third);
		case 21: // intrinsic
			return intrinsic(numberOf(first) | 0);
		case 22: // isNullish
			return fromBoolean(isNullish(first));
		case 23: // isObject
			return fromBoolean(isObject(first));
		case 24: // isPrivateIn
			return fromBoolean(isPrivateIn(first, second));
		case 25: // isStillIn
			return fromBoolean(isStillIn(first, second));
		case 26: // iteratorMethod
			return iteratorMethod(first);
		case 27: // iteratorTarget
			return iteratorTarget(first);
		case 28: // join
			return join(first, second);
		case 29: // keyFor
			return keyFor(first, second);
		case 30: // linkClass
			linkClass(first, second, third);
			break;
		case 31: // mapArgument
			mapArgument(
				first,
				numberOf(second) | 0,
				third,
				numberOf(load64(at + 24)) | 0
			);
			break;
		case 32: // newArray
			return newArray(0, 0);
		case 33: // newObject
			return newObject(first, numberOf(second) | 0);
		case 34: // newPlain
			return newPlain();
		case 35: // newPrivate
			return newPrivate(first);
		case 36: // newRegExp
			return newRegExp(first, second, third);
		case 37: // nextScope
			return nextScope(first);
		case 38: // orUndefined
			return orUndefined(first);
		case 39: // push
			push(first, second);
			break;
		case 40: // pushHole
			pushHole(first);
			break;
		case 41: // restOf
			return restOf(first);
		case 42: // returnOf
			return returnOf(first);
		case 43: // setExtra
			setExtra(first, second);
			break;
		case 44: // setLiteralPrototype
			setLiteralPrototype(first, second);
			break;
		case 45: // setPrivate
			setPrivate(first, second, third);
			break;
		case 46: // setSuper
			setSuper(
				first,
				second,
				third,
				load64(at + 24),
				numberOf(load64(at + 32)) | 0
			);
			break;
		case 47: // sloppyThis
			return sloppyThis(first);
		case 48: // spread
			spread(first, second);
			break;
		case 49: // startIterator
			return startIterator(first);
		case 50: // startSlowIterator
			return startSlowIterator(first);
		case 51: // stepIterator
			return stepIterator(first);
		case 52: // superOf
			return superOf(first);
		case 53: // toObject
			return toObject(first);
		case 54: // toPropertyKey
			return toPropertyKey(first);
		case 55: // toText
			return toText(first);
		case 56: // typeOf
			return typeOf(first);
		case 57: // skipItem
			return fromBoolean(skipItem(first));
		case 58: // callSpread
			return callSpread(first, second, third, load64(at + 24));
		default:
			trap();
	}
	return undefinedValue();
}

/**
 * @param {i32} operator as `ARITHMETIC` of `emit.js` numbers them
 * @param {i64} left a value
 * @param {i64} right another
 * @returns {i64} the result
 */
function calculate(operator, left, right) {
	if (!isNumber(left) || !isNumber(right)) {
		return arithmetic(operator, left, right);
	}
	const first = numberOf(left);
	const second = numberOf(right);
	switch (operator) {
		case 3:
			return fromNumber(first / second);
		case 4:
			return fromNumber(remainder(first, second));
		case 6:
			return fromInt(toInt32(first) & toInt32(second));
		case 7:
			return fromInt(toInt32(first) | toInt32(second));
		case 8:
			return fromInt(toInt32(first) ^ toInt32(second));
		case 9:
			return fromInt(toInt32(first) << toInt32(second));
		case 10:
			return fromInt(toInt32(first) >> toInt32(second));
	}
	return arithmetic(operator, left, right);
}

/**
 * Runs a frame from the instruction it is at until it returns or stops. The
 * instructions are those `OPERATIONS` of `bytecode.js` numbers.
 * @param {i32} frame the frame
 * @returns {i64} what the function returned, or a coroutine stopped with
 */
function interpret(frame) {
	const registers = frame + REGISTERS;
	const code = low32(load64(frame + FRAME_CODE));
	const words =
		code +
		load32(code + CODE_WORDS) +
		load32(code + CODE_HANDLERS) * HANDLER_SIZE;
	let at = load32(frame + FRAME_PLACE);
	for (;;) {
		store32(frame + FRAME_PLACE, at);
		// What most instructions take: where the result goes and two registers.
		const into = registers + load32(at + 4);
		switch (load32(at)) {
			case 0: {
				// MOVE
				store64(into, load64(registers + load32(at + 8)));
				at += 12;
				break;
			}
			case 1: {
				// CONSTANT
				store64(into, load64(code + load32(at + 8)));
				at += 12;
				break;
			}
			case 2: {
				// SET_CONSTANT
				touch(code);
				store64(code + load32(at + 8), load64(into));
				at += 12;
				break;
			}
			case 3: {
				// JUMP
				at = words + load32(at + 4);
				break;
			}
			case 4: {
				// JUMP_TRUE
				at = isTrue(load64(into)) ? words + load32(at + 8) : at + 12;
				break;
			}
			case 5: {
				// JUMP_FALSE
				at = isTrue(load64(into)) ? at + 12 : words + load32(at + 8);
				break;
			}
			case 6: {
				// JUMP_SAME
				at =
					load64(into) === load64(registers + load32(at + 8))
						? words + load32(at + 12)
						: at + 16;
				break;
			}
			case 7: {
				// JUMP_NOT_SAME
				at =
					load64(into) === load64(registers + load32(at + 8))
						? at + 16
						: words + load32(at + 12);
				break;
			}
			case 8: {
				// JUMP_NULLISH
				at = isNullish(load64(into)) ? words + load32(at + 8) : at + 12;
				break;
			}
			case 9: {
				// JUMP_NOT_NULLISH
				at = isNullish(load64(into)) ? at + 12 : words + load32(at + 8);
				break;
			}
			// A comparison, then where to go when it does not hold.
			case 10: {
				// UNLESS_LESS
				const left = load64(into);
				const right = load64(registers + load32(at + 8));
				const isMet =
					isNumber(left) && isNumber(right)
						? numberOf(left) < numberOf(right)
						: compare(1, left, right);
				at = isMet ? at + 16 : words + load32(at + 12);
				break;
			}
			case 11: {
				// UNLESS_LESS_OR_EQUAL
				const left = load64(into);
				const right = load64(registers + load32(at + 8));
				const isMet =
					isNumber(left) && isNumber(right)
						? numberOf(left) <= numberOf(right)
						: compare(2, left, right);
				at = isMet ? at + 16 : words + load32(at + 12);
				break;
			}
			case 12: {
				// UNLESS_GREATER
				const left = load64(into);
				const right = load64(registers + load32(at + 8));
				const isMet =
					isNumber(left) && isNumber(right)
						? numberOf(left) > numberOf(right)
						: compare(3, left, right);
				at = isMet ? at + 16 : words + load32(at + 12);
				break;
			}
			case 13: {
				// UNLESS_GREATER_OR_EQUAL
				const left = load64(into);
				const right = load64(registers + load32(at + 8));
				const isMet =
					isNumber(left) && isNumber(right)
						? numberOf(left) >= numberOf(right)
						: compare(4, left, right);
				at = isMet ? at + 16 : words + load32(at + 12);
				break;
			}
			case 14: {
				// UNLESS_EQUAL
				at = strictEquals(load64(into), load64(registers + load32(at + 8)))
					? at + 16
					: words + load32(at + 12);
				break;
			}
			case 15: {
				// UNLESS_NOT_EQUAL
				at = strictEquals(load64(into), load64(registers + load32(at + 8)))
					? words + load32(at + 12)
					: at + 16;
				break;
			}
			// Variables: how many scopes above, then the place in that one.
			case 16: {
				// SCOPED
				const cell = scopeAbove(load32(frame + FRAME_SCOPE), load32(at + 8));
				store64(into, load64(cell + load32(at + 12)));
				at += 16;
				break;
			}
			case 17: {
				// SET_SCOPED
				const cell = scopeAbove(load32(frame + FRAME_SCOPE), load32(at + 8));
				touch(cell);
				store64(cell + load32(at + 12), load64(into));
				at += 16;
				break;
			}
			case 18: {
				// SCOPED_IN
				const cell = scopeAbove(
					load32(registers + load32(at + 16)),
					load32(at + 8)
				);
				store64(into, load64(cell + load32(at + 12)));
				at += 20;
				break;
			}
			case 19: {
				// SET_SCOPED_IN
				const cell = scopeAbove(
					load32(registers + load32(at + 16)),
					load32(at + 8)
				);
				touch(cell);
				store64(cell + load32(at + 12), load64(into));
				at += 20;
				break;
			}
			case 20: {
				// NEW_SCOPE
				const parent = low32(load64(registers + load32(at + 8)));
				store64(
					into,
					pack(
						TAG_INTERNAL,
						newScope(parent, load32(at + 12), undefinedValue())
					)
				);
				at += 16;
				break;
			}
			case 21: {
				// SCOPE
				const cell = scopeAbove(
					load32(registers + load32(at + 8)),
					load32(at + 12)
				);
				store64(into, pack(TAG_INTERNAL, cell));
				at += 16;
				break;
			}
			// A variable that modules share, by its address.
			case 22: {
				// SHARED
				store64(into, load64(load32(at + 8)));
				at += 12;
				break;
			}
			case 23: {
				// SET_SHARED
				store64(load32(at + 8), load64(into));
				at += 12;
				break;
			}
			// The callee, `this` and the arguments one after the other.
			case 24: {
				// CALL
				const base = registers + load32(at + 8);
				const callee = load64(base);
				if (!isCallable(callee)) {
					failCall(callee, load64(registers + load32(at + 16)));
				}
				store64(
					into,
					callInterpreted(callee, load64(base + 8), load32(at + 12), base + 16)
				);
				at += 20;
				break;
			}
			case 25: {
				// CONSTRUCT
				const base = registers + load32(at + 8);
				store64(
					into,
					construct(
						load64(base),
						load64(base + 8),
						load32(at + 12),
						base + 16,
						registers + load32(at + 16)
					)
				);
				at += 20;
				break;
			}
			// A function of the library, by its place among the intrinsics.
			case 26: {
				// LIBRARY
				store64(
					into,
					callInterpreted(
						intrinsic(load32(at + 16)),
						undefinedValue(),
						load32(at + 12),
						registers + load32(at + 8)
					)
				);
				at += 20;
				break;
			}
			case 27: {
				// RUNTIME
				store64(into, callRuntime(load32(at + 12), registers + load32(at + 8)));
				at += 16;
				break;
			}
			case 28: {
				// GET
				store64(
					into,
					getValue(
						load64(registers + load32(at + 8)),
						load64(registers + load32(at + 12))
					)
				);
				at += 16;
				break;
			}
			case 29: {
				// SET
				setValue(
					load64(into),
					load64(registers + load32(at + 8)),
					load64(registers + load32(at + 12)),
					load32(at + 16)
				);
				at += 20;
				break;
			}
			case 30: {
				// DEFINE
				defineData(
					load64(into),
					toKey(load64(registers + load32(at + 8))),
					load64(registers + load32(at + 12)),
					7
				);
				at += 16;
				break;
			}
			case 31: {
				// GLOBAL
				const name = load64(registers + load32(at + 8));
				const held = readGlobal(name);
				if (held === holeValue() && load32(at + 12) !== 0) {
					fail(FAIL_NOT_DEFINED, name, undefinedValue());
				}
				store64(into, held === holeValue() ? undefinedValue() : held);
				at += 16;
				break;
			}
			case 32: {
				// ADD
				const left = load64(registers + load32(at + 8));
				const right = load64(registers + load32(at + 12));
				store64(
					into,
					isNumber(left) && isNumber(right)
						? fromNumber(numberOf(left) + numberOf(right))
						: add(left, right)
				);
				at += 16;
				break;
			}
			case 33: {
				// SUBTRACT
				const left = load64(registers + load32(at + 8));
				const right = load64(registers + load32(at + 12));
				store64(
					into,
					isNumber(left) && isNumber(right)
						? fromNumber(numberOf(left) - numberOf(right))
						: arithmetic(1, left, right)
				);
				at += 16;
				break;
			}
			case 34: {
				// MULTIPLY
				const left = load64(registers + load32(at + 8));
				const right = load64(registers + load32(at + 12));
				store64(
					into,
					isNumber(left) && isNumber(right)
						? fromNumber(numberOf(left) * numberOf(right))
						: arithmetic(2, left, right)
				);
				at += 16;
				break;
			}
			case 35: {
				// ARITHMETIC
				store64(
					into,
					calculate(
						load32(at + 16),
						load64(registers + load32(at + 8)),
						load64(registers + load32(at + 12))
					)
				);
				at += 20;
				break;
			}
			case 36: {
				// COMPARE
				store64(
					into,
					fromBoolean(
						holds(
							load32(at + 16),
							load64(registers + load32(at + 8)),
							load64(registers + load32(at + 12))
						)
					)
				);
				at += 20;
				break;
			}
			case 37: {
				// UNARY
				store64(
					into,
					calculateOne(load32(at + 12), load64(registers + load32(at + 8)))
				);
				at += 16;
				break;
			}
			case 38: {
				// NOT
				store64(into, fromBoolean(!isTrue(load64(registers + load32(at + 8)))));
				at += 12;
				break;
			}
			case 39: {
				// TRUTH
				store64(into, fromBoolean(isTrue(load64(registers + load32(at + 8)))));
				at += 12;
				break;
			}
			case 40: {
				// SAME
				store64(
					into,
					fromBoolean(
						load64(registers + load32(at + 8)) ===
							load64(registers + load32(at + 12))
					)
				);
				at += 16;
				break;
			}
			case 41: {
				// ARRAY
				store64(into, newArray(load32(at + 12), registers + load32(at + 8)));
				at += 16;
				break;
			}
			case 42: {
				// FUNCTION
				store64(
					into,
					newInterpreted(
						load64(code + load32(at + 8)),
						load64(registers + load32(at + 12)),
						load64(registers + load32(at + 16))
					)
				);
				at += 20;
				break;
			}
			case 43: {
				// ARGUMENT
				const index = load32(at + 8);
				store64(
					into,
					index < load32(frame + FRAME_COUNT)
						? load64(load32(frame + FRAME_ARGS) + index * 8)
						: undefinedValue()
				);
				at += 12;
				break;
			}
			case 44: {
				// REST
				store64(
					into,
					restArray(
						load32(frame + FRAME_COUNT),
						load32(frame + FRAME_ARGS),
						load32(at + 8)
					)
				);
				at += 12;
				break;
			}
			case 45: {
				// MODE
				store64(into, load64(load32(frame + FRAME_STATE) + STATE_MODE));
				at += 8;
				break;
			}
			// Stops a coroutine: what it is resumed with goes to `into`.
			case 46: {
				// YIELD
				const state = load32(frame + FRAME_STATE);
				const value = load64(registers + load32(at + 8));
				touch(state);
				store64(state + STATE_PLACE, fromInt(1));
				store64(state + STATE_STOP, fromInt(load32(at + 12)));
				copyBytes(state + STATE_FRAME, frame, frameSize(code));
				leaveFrame(frame, code);
				return value;
			}
			case 47: {
				// RETURN
				const value = load64(into);
				if (tagOf(load64(frame + FRAME_STATE)) === TAG_INTERNAL) {
					store64(load32(frame + FRAME_STATE) + STATE_STOP, fromInt(0));
				}
				leaveFrame(frame, code);
				return value;
			}
			case 48: {
				// THROW
				throwValue(load64(into));
				trap();
				break;
			}
			case 49: {
				// COLLECT
				if (collectIsDue()) collect();
				at += 4;
				break;
			}
			case 50: {
				// NUMERIC
				const value = load64(registers + load32(at + 8));
				store64(into, isNumber(value) ? value : toNumeric(value));
				at += 12;
				break;
			}
			default:
				trap();
		}
	}
}

/**
 * Calls a function whose arguments are in the frame that calls it.
 * @param {i64} callee a callable object
 * @param {i64} receiver what `this` is
 * @param {i32} count how many arguments there are
 * @param {i32} args where they are
 * @returns {i64} what it returned
 */
function callInterpreted(callee, receiver, count, args) {
	return callFunction(low32(callee), receiver, undefinedValue(), count, args);
}

/**
 * @param {i32} operator `1` to negate, `2` for `~`, `3` for `++`, `4` for `--`, `5` for `+`
 * @param {i64} value a value, numeric already for `++` and `--`
 * @returns {i64} the result
 */
function calculateOne(operator, value) {
	if (operator === 5) return fromNumber(toNumber(value));
	if (isNumber(value)) {
		const number = numberOf(value);
		if (operator === 1) return fromNumber(-number);
		if (operator === 2) return fromInt(~toInt32(number));
		return fromNumber(operator === 3 ? number + 1 : number - 1);
	}
	return unary(operator, toNumeric(value));
}

module.exports = {
	callRecords,
	catchInterpreted,
	edgeOfCode,
	enterInterpreted,
	findCall,
	interpret,
	interpretedCode,
	newCode,
	newInterpreted,
	placeOfWait,
	sourceOfCode,
	startInterpreted,
	tailOfCode
};
