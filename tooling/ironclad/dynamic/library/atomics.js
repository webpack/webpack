/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Atomics`, for a program of one thread: no other one sees a step halfway, and
 * none can wake it while it waits.
 */

const { CLASS_SHARED_ARRAY_BUFFER, toIndex } = require("./buffers");
const { defineGlobal, defineMethods } = require("./define");
const { RangeError, TypeError, showPlain } = require("./errors");
const { defineTag } = require("./iterators");
const { newPromise, resolvePromise } = require("./promises");
const { clearTimer, startTimer } = require("./timers");
const { FIRST_CLASS, SIZES } = require("./typed-arrays");

const CLASS_UINT8_CLAMPED_ARRAY = 95;
const CLASS_FLOAT16_ARRAY = 98;
const CLASS_INT32_ARRAY = 99;
const CLASS_FLOAT32_ARRAY = 101;
const CLASS_FLOAT64_ARRAY = 102;
const CLASS_BIGINT64_ARRAY = 103;
const INFINITE = 1 / 0;
// The operators of the runtime's `bigIntArithmetic`.
const SUBTRACT = 1;
const AND = 6;
const OR = 7;
const XOR = 8;
const ADD = 12;

/**
 * @param {TypedArray} view a typed array of integers
 * @param {string} name the function's name
 * @returns {void}
 */
const checkAttached = (view, name) => {
	if (runtime.bufferLength(runtime.dataOf(view)) === -1) {
		throw new TypeError(
			`Cannot perform Atomics.${name} on a detached ArrayBuffer`
		);
	}
};

/**
 * `ValidateIntegerTypedArray`.
 * @param {unknown} view any value
 * @param {string} name the function's name
 * @param {boolean} isWaited whether it is to wait on or to wake those that do
 * @param {boolean} isWritten whether its buffer must be writable
 * @returns {void}
 */
const checkView = (view, name, isWaited, isWritten) => {
	const kind = runtime.isView(view) ? runtime.classOf(view) : 0;
	const isRight = isWaited
		? kind === CLASS_INT32_ARRAY || kind === CLASS_BIGINT64_ARRAY
		: kind !== 0 &&
			kind !== CLASS_UINT8_CLAMPED_ARRAY &&
			kind !== CLASS_FLOAT16_ARRAY &&
			kind !== CLASS_FLOAT32_ARRAY &&
			kind !== CLASS_FLOAT64_ARRAY;
	if (!isRight) {
		throw new TypeError(
			`${showPlain(view)} is not an ${isWaited ? "int32 or BigInt64" : "integer"} typed array.`
		);
	}
	checkAttached(view, name);
	if (runtime.viewLength(view) === -1) {
		throw new TypeError(
			`Cannot perform Atomics.${name} on an out-of-bounds typed array`
		);
	}
	if (isWritten && runtime.isImmutable(runtime.dataOf(view))) {
		throw new TypeError(
			`Cannot perform Atomics.${name} on an immutable ArrayBuffer`
		);
	}
};

const OUTSIDE = "Invalid atomic access index";

/**
 * `ValidateAtomicAccess`.
 * @param {TypedArray} view a typed array of integers
 * @param {unknown} index what is given for an index
 * @returns {number} the index
 */
const placeOf = (view, index) => {
	const length = runtime.viewLength(view);
	const at = toIndex(index, OUTSIDE);
	if (at >= length) throw new RangeError(OUTSIDE);
	return at;
};

/**
 * `RevalidateAtomicAccess`, once the arguments have run what they may.
 * @param {TypedArray} view a typed array of integers
 * @param {string} name the function's name
 * @param {number} at an index
 * @returns {void}
 */
const checkAgain = (view, name, at) => {
	checkAttached(view, name);
	if (at >= runtime.viewLength(view)) throw new RangeError(OUTSIDE);
};

/**
 * @param {TypedArray} view a typed array of integers
 * @param {unknown} value any value
 * @returns {number | bigint} it as an integer of the kind the array has
 */
const toInteger = (view, value) =>
	runtime.classOf(view) >= CLASS_BIGINT64_ARRAY
		? runtime.toElement(CLASS_BIGINT64_ARRAY, value)
		: runtime.toInteger(value);

/**
 * `AtomicReadModifyWrite`.
 * @param {string} name the function's name
 * @param {unknown} view what holds the element
 * @param {unknown} index its index
 * @param {unknown} value the operand
 * @param {(old: number | bigint, operand: number | bigint) => number | bigint} compute gives what the element becomes
 * @returns {number | bigint} what it was
 */
const modify = (name, view, index, value, compute) => {
	checkView(view, name, false, true);
	const at = placeOf(view, index);
	const operand = toInteger(view, value);
	checkAgain(view, name, at);
	const old = runtime.viewAt(view, at);
	runtime.setViewAt(view, at, compute(old, operand));
	return old;
};

/**
 * @param {number} operator an operator of `bigIntArithmetic`
 * @returns {(first: number | bigint, second: number | bigint) => number | bigint} it, for numbers of a kind
 */
const operatorOf = (operator) => (first, second) => {
	if (typeof first === "bigint") {
		return runtime.bigIntArithmetic(operator, first, second);
	}
	if (operator === ADD) return first + second;
	if (operator === SUBTRACT) return first - second;
	if (operator === AND) return first & second;
	return operator === OR ? first | second : first ^ second;
};
const add = operatorOf(ADD);
const subtract = operatorOf(SUBTRACT);
const and = operatorOf(AND);
const or = operatorOf(OR);
const xor = operatorOf(XOR);

/**
 * A promise that waits for an element to be woken.
 * @typedef {object} Waiter
 * @property {object} buffer the buffer that has it
 * @property {number} place its first byte there
 * @property {Promise<unknown>} promise what settles
 * @property {number} timer the timer that gives up, `0` for none
 * @property {Waiter | undefined} next the one that waits after it
 */

/** @type {Waiter | undefined} */
let first;

/**
 * @param {TypedArray} view a typed array
 * @param {number} at an index
 * @returns {number} the element's first byte in the buffer
 */
const byteOf = (view, at) =>
	runtime.viewOffset(view) + at * SIZES[runtime.classOf(view) - FIRST_CLASS];

/**
 * @param {Waiter} waiter one that waits no more
 * @returns {void}
 */
const forget = (waiter) => {
	if (first === waiter) {
		first = waiter.next;
		return;
	}
	let before = first;
	while (before.next !== waiter) before = before.next;
	before.next = waiter.next;
};

/**
 * `DoWait`.
 * @param {unknown} view what holds the element
 * @param {unknown} index its index
 * @param {unknown} value what it must be to wait
 * @param {unknown} timeout how long to wait at most, in milliseconds
 * @param {boolean} isAsync whether a promise waits
 * @returns {string | { async: boolean, value: unknown }} how the wait ended, or will
 */
const wait = (view, index, value, timeout, isAsync) => {
	checkView(view, isAsync ? "waitAsync" : "wait", true, false);
	const buffer = runtime.dataOf(view);
	if (runtime.classOf(buffer) !== CLASS_SHARED_ARRAY_BUFFER) {
		throw new TypeError(`${showPlain(view)} is not a shared typed array.`);
	}
	const at = placeOf(view, index);
	const kind = runtime.classOf(view);
	const expected = runtime.roundElement(kind, runtime.toElement(kind, value));
	const limit = runtime.toNumber(timeout);
	const most = limit !== limit ? INFINITE : limit < 0 ? 0 : limit;
	if (runtime.viewAt(view, at) !== expected) {
		return isAsync ? { async: false, value: "not-equal" } : "not-equal";
	}
	if (!isAsync) {
		if (most === INFINITE) {
			throw new TypeError("Atomics.wait cannot be called in this context");
		}
		const end = runtime.now() + most;
		while (runtime.now() < end);
		return "timed-out";
	}
	if (most === 0) return { async: false, value: "timed-out" };
	/** @type {Waiter} */
	const waiter = {
		buffer,
		place: byteOf(view, at),
		promise: newPromise(),
		timer: 0,
		next: undefined
	};
	if (first === undefined) {
		first = waiter;
	} else {
		let last = first;
		while (last.next !== undefined) last = last.next;
		last.next = waiter;
	}
	if (most !== INFINITE) {
		waiter.timer = startTimer(() => {
			forget(waiter);
			resolvePromise(waiter.promise, "timed-out");
		}, most);
	}
	return { async: true, value: waiter.promise };
};

const atomics = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
defineMethods(atomics, {
	add(typedArray, index, value) {
		return modify("add", typedArray, index, value, add);
	},
	and(typedArray, index, value) {
		return modify("and", typedArray, index, value, and);
	},
	compareExchange(typedArray, index, expectedValue, replacementValue) {
		checkView(typedArray, "compareExchange", false, true);
		const at = placeOf(typedArray, index);
		const expected = toInteger(typedArray, expectedValue);
		const replacement = toInteger(typedArray, replacementValue);
		checkAgain(typedArray, "compareExchange", at);
		const old = runtime.viewAt(typedArray, at);
		if (runtime.roundElement(runtime.classOf(typedArray), expected) === old) {
			runtime.setViewAt(typedArray, at, replacement);
		}
		return old;
	},
	exchange(typedArray, index, value) {
		return modify(
			"exchange",
			typedArray,
			index,
			value,
			(_old, operand) => operand
		);
	},
	isLockFree(size) {
		const count = runtime.toInteger(size);
		return count === 1 || count === 2 || count === 4 || count === 8;
	},
	load(typedArray, index) {
		checkView(typedArray, "load", false, false);
		const at = placeOf(typedArray, index);
		checkAgain(typedArray, "load", at);
		return runtime.viewAt(typedArray, at);
	},
	notify(typedArray, index, count) {
		checkView(typedArray, "notify", true, false);
		const at = placeOf(typedArray, index);
		let left = INFINITE;
		if (count !== undefined) {
			left = runtime.toInteger(count);
			if (left < 0) left = 0;
		}
		const buffer = runtime.dataOf(typedArray);
		const place = byteOf(typedArray, at);
		let woken = 0;
		let waiter = first;
		while (waiter !== undefined && woken < left) {
			if (waiter.buffer === buffer && waiter.place === place) {
				forget(waiter);
				if (waiter.timer !== 0) clearTimer(waiter.timer);
				resolvePromise(waiter.promise, "ok");
				woken++;
			}
			waiter = waiter.next;
		}
		return woken;
	},
	or(typedArray, index, value) {
		return modify("or", typedArray, index, value, or);
	},
	pause(iterationNumber = undefined) {
		if (
			iterationNumber !== undefined &&
			(typeof iterationNumber !== "number" || iterationNumber % 1 !== 0)
		) {
			throw new TypeError(`${showPlain(iterationNumber)} is not an integer`);
		}
	},
	store(typedArray, index, value) {
		checkView(typedArray, "store", false, true);
		const at = placeOf(typedArray, index);
		const integer = toInteger(typedArray, value);
		checkAgain(typedArray, "store", at);
		runtime.setViewAt(typedArray, at, integer);
		return integer;
	},
	sub(typedArray, index, value) {
		return modify("sub", typedArray, index, value, subtract);
	},
	wait(typedArray, index, value, timeout) {
		return wait(typedArray, index, value, timeout, false);
	},
	waitAsync(typedArray, index, value, timeout) {
		return wait(typedArray, index, value, timeout, true);
	},
	xor(typedArray, index, value) {
		return modify("xor", typedArray, index, value, xor);
	}
});
defineTag(atomics, "Atomics");
defineGlobal("Atomics", atomics);
