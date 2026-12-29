/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The dynamic mode's runtime, compiled once and linked into each program: what
 * the language's statements need beside its operators, and everything
 * `emit.js` and `library/` call by name.
 */

/** @import { i32, i64 } from "../numbers.d.ts" */

const { allocatePermanent, release } = require("../heap");
const {
	callFunction,
	load32,
	load64,
	low32,
	store64,
	throwValue,
	trap
} = require("../memory");
const {
	TAG_INTERNAL,
	addCaches,
	addRoots,
	collect,
	copyScope,
	fromInt,
	fromNumber,
	fromText,
	holeValue,
	isNullish,
	isObject,
	isSymbol,
	liveCells,
	makeLiterals,
	newBlock,
	newScope,
	newSymbol,
	nullValue,
	numberOf,
	openReserve,
	pack,
	startCells,
	symbolDescription,
	tagOf,
	textOf,
	undefinedValue
} = require("./cells");
const {
	CLASS_ARRAY,
	addPrivate,
	call,
	callHook,
	callWith,
	classOf,
	classPrototype,
	construct,
	createFrom,
	dataOf,
	define,
	defineCached,
	defineData,
	deleteProperty,
	extraOf,
	fail,
	fillAccessor,
	foundFlags,
	foundValue,
	get,
	getCached,
	getFrom,
	getGlobal,
	getLength,
	getOwn,
	getPrivate,
	getPrototype,
	getterOf,
	has,
	hasPrivate,
	intrinsic,
	isCallable,
	isConstructor,
	isExtensible,
	keyValue,
	linkClass,
	newAccessor,
	newArray,
	newFunction,
	newObject,
	newPlain,
	newPrivate,
	objectFlags,
	ownKeys,
	preventExtensions,
	protect,
	push,
	remove,
	removeOwn,
	sameValue,
	set,
	setCached,
	setClass,
	setData,
	setExtra,
	setFound,
	setFrom,
	setIntrinsic,
	setObjectFlags,
	setPrivate,
	setPrototype,
	setterOf,
	startKeys,
	startObjects,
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
	isBigInt,
	isIn,
	join,
	looseEquals,
	ordinaryHasInstance,
	power,
	remainder,
	setValue,
	strictEquals,
	superOf,
	toBoolean,
	toInt32,
	toInteger,
	toNumber,
	toNumeric,
	toPrimitive,
	toPropertyKey,
	toText,
	typeOf,
	unary
} = require("./operators");

// Places in the table of intrinsics: see `intrinsics.js`.
const ARRAY_PROTOTYPE = 2;
const KEY_PROTOTYPE = 14;
const GLOBAL_OBJECT = 8;
const HOOK_FAIL = 32;
const WORD_NEXT = 78;
const WORD_DONE = 79;
const WORD_VALUE = 80;
const WORD_RETURN = 81;
const SYMBOL_ITERATOR = 98;
const ARRAY_VALUES = 112;
const ARRAY_ITERATOR_PROTOTYPE = 113;
const ARRAY_ITERATOR_NEXT = 114;

const FAIL_NOT_ITERABLE = 26;
const FAIL_NOT_AN_OBJECT = 27;
const FAIL_STACK = 14;
const FAIL_NOT_FUNCTION = 1;
const FAIL_READONLY = 4;
const FAIL_UNINITIALIZED = 8;
const FAIL_REDEFINE = 18;
const FAIL_IN = 20;
const FAIL_NO_SUPER = 36;

// An iterator's record, a scope: the iterator, its `next`, whether it ended,
// then for an array read without either of them its next index and itself.
const ITERATOR = 16;
const METHOD = 24;
const ENDED = 32;
const INDEX = 40;
const ITEMS = 48;
// How many values a coroutine keeps before its frame.
const FRAME = 7;

/**
 * Sets up the runtime, before a program's own code runs.
 * @returns {void}
 */
function start() {
	startCells();
	startObjects();
}

/**
 * Throws the error a stack that grew too deep is.
 * @returns {void}
 */
function failStack() {
	openReserve(true);
	const error = callHook(
		HOOK_FAIL,
		1,
		fromInt(FAIL_STACK),
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
	openReserve(false);
	throwValue(error);
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is an array that iterates as arrays do, whose steps nothing can see
 */
function isPlainlyIterable(value) {
	if (
		classOf(value) !== CLASS_ARRAY ||
		getPrototype(value) !== intrinsic(ARRAY_PROTOTYPE)
	) {
		return false;
	}
	const values = intrinsic(ARRAY_VALUES);
	const next = intrinsic(ARRAY_ITERATOR_NEXT);
	return (
		isObject(values) &&
		isObject(next) &&
		get(value, intrinsic(SYMBOL_ITERATOR)) === values &&
		getOwn(intrinsic(ARRAY_ITERATOR_PROTOTYPE), intrinsic(WORD_NEXT)) &&
		foundValue() === next
	);
}

/**
 * `GetIterator`.
 * @param {i64} value what is iterated
 * @returns {i64} the iterator's record
 */
function startIterator(value) {
	if (isPlainlyIterable(value)) {
		const record = newScope(0, 5, undefinedValue());
		store64(record + INDEX, fromInt(0));
		store64(record + ITEMS, value);
		return pack(TAG_INTERNAL, record);
	}
	const method = isNullish(value)
		? undefinedValue()
		: get(value, intrinsic(SYMBOL_ITERATOR));
	if (!isCallable(method)) fail(FAIL_NOT_ITERABLE, value, undefinedValue());
	return iteratorOf(
		callWith(
			method,
			value,
			0,
			undefinedValue(),
			undefinedValue(),
			undefinedValue(),
			undefinedValue()
		)
	);
}

/**
 * `GetIteratorDirect`.
 * @param {i64} iterator an iterator
 * @returns {i64} its record
 */
function iteratorOf(iterator) {
	if (!isObject(iterator)) {
		fail(FAIL_NOT_AN_OBJECT, iterator, undefinedValue());
	}
	const top = protect(iterator);
	const next = get(iterator, intrinsic(WORD_NEXT));
	unprotect(top);
	const record = newScope(0, 5, undefinedValue());
	store64(record + ITERATOR, iterator);
	store64(record + METHOD, next);
	return pack(TAG_INTERNAL, record);
}

/**
 * `IteratorStepValue`: an iterator that throws or ends is not closed.
 * @param {i64} iterator an iterator's record
 * @returns {i64} its next value, the hole once it ended
 */
function stepIterator(iterator) {
	const record = low32(iterator);
	if (load64(record + ENDED) !== undefinedValue()) return holeValue();
	const items = load64(record + ITEMS);
	if (isObject(items)) {
		const index = numberOf(load64(record + INDEX));
		if (index < numberOf(dataOf(items))) {
			store64(record + INDEX, fromNumber(index + 1));
			return get(items, fromNumber(index));
		}
		store64(record + ENDED, fromInt(1));
		return holeValue();
	}
	store64(record + ENDED, fromInt(1));
	const top = protect(iterator);
	const result = callWith(
		load64(record + METHOD),
		load64(record + ITERATOR),
		0,
		undefinedValue(),
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
	if (!isObject(result)) fail(FAIL_NOT_AN_OBJECT, result, undefinedValue());
	protect(result);
	let value = holeValue();
	if (!toBoolean(get(result, intrinsic(WORD_DONE)))) {
		value = get(result, intrinsic(WORD_VALUE));
		store64(record + ENDED, undefinedValue());
	}
	unprotect(top);
	return value;
}

/**
 * `IteratorClose`, but for the error that closed it.
 * @param {i64} iterator an iterator's record
 * @param {i32} checked `1` to throw when its `return` gives no object
 * @returns {void}
 */
function closeIterator(iterator, checked) {
	const record = low32(iterator);
	if (
		load64(record + ENDED) !== undefinedValue() ||
		isObject(load64(record + ITEMS))
	) {
		return;
	}
	store64(record + ENDED, fromInt(1));
	const target = load64(record + ITERATOR);
	const method = get(target, intrinsic(WORD_RETURN));
	if (isNullish(method)) return;
	const result = callWith(
		method,
		target,
		0,
		undefinedValue(),
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
	if (checked !== 0 && !isObject(result)) {
		fail(FAIL_NOT_AN_OBJECT, result, undefinedValue());
	}
}

/**
 * Adds every value of an iterable to an array, as `[...value]` does.
 * @param {i64} array the array
 * @param {i64} value the iterable
 * @returns {void}
 */
function spread(array, value) {
	const top = protect(array);
	protect(value);
	const iterator = startIterator(value);
	protect(iterator);
	for (;;) {
		const item = stepIterator(iterator);
		if (item === holeValue()) break;
		push(array, item);
	}
	unprotect(top);
}

/**
 * `CopyDataProperties`.
 * @param {i64} target the object they go to
 * @param {i64} source the value they come from
 * @param {i64} excluded an array of the keys left out, or `undefined`
 * @returns {void}
 */
function copyProperties(target, source, excluded) {
	if (isNullish(source)) return;
	const from = toObject(source);
	const top = protect(target);
	protect(from);
	protect(excluded);
	const keys = ownKeys(from);
	protect(keys);
	const count = numberOf(dataOf(keys));
	for (let i = 0; i < count; i++) {
		const key = toKey(get(keys, fromInt(i)));
		if (isObject(excluded) && includes(excluded, key)) continue;
		if (!getOwn(from, key) || (foundFlags() & 2) === 0) continue;
		defineData(target, key, get(from, key), 7);
	}
	unprotect(top);
}

/**
 * @param {i64} keys an array of keys
 * @param {i64} key a key
 * @returns {boolean} whether it is one of them
 */
function includes(keys, key) {
	const count = numberOf(dataOf(keys));
	for (let i = 0; i < count; i++) {
		if (toKey(get(keys, fromInt(i))) === key) return true;
	}
	return false;
}

/**
 * @param {i32} count how many arguments a function was given
 * @param {i32} args where they are
 * @param {i32} from the first one a rest parameter takes
 * @returns {i64} an array of them
 */
function restArray(count, args, from) {
	return count > from
		? newArray(count - from, args + from * 8)
		: newArray(0, 0);
}

/**
 * Calls a value with the elements of an array the program cannot reach.
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i64} args the array
 * @returns {i64} what it returned
 */
function callArray(callee, receiver, args) {
	const top = protect(args);
	const result = call(
		callee,
		receiver,
		numberOf(dataOf(args)) | 0,
		elementsOf(args)
	);
	unprotect(top);
	return result;
}

/**
 * @param {i64} callee what `new` is given
 * @param {i64} newTarget what `new.target` is
 * @param {i64} args an array the program cannot reach
 * @returns {i64} the object made
 */
function constructArray(callee, newTarget, args) {
	const top = protect(args);
	const result = construct(
		callee,
		newTarget,
		numberOf(dataOf(args)) | 0,
		elementsOf(args)
	);
	unprotect(top);
	return result;
}

/**
 * @param {i64} array an array without holes
 * @returns {i32} where its elements are
 */
function elementsOf(array) {
	return load32(low32(array) + 20);
}

/**
 * `this` of a function outside strict mode.
 * @param {i64} value what it was called on
 * @returns {i64} it as an object, the global one for none
 */
function sloppyThis(value) {
	if (isObject(value)) return value;
	return isNullish(value) ? intrinsic(GLOBAL_OBJECT) : toObject(value);
}

/**
 * @param {i64} scope a scope's value
 * @returns {i64} a copy of it, a loop's next iteration's
 */
function nextScope(scope) {
	return pack(TAG_INTERNAL, copyScope(low32(scope)));
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether only the runtime sees it: a scope or a record
 */
function isInternal(value) {
	return tagOf(value) === TAG_INTERNAL;
}

/**
 * What a generator or an async function is between two runs: the place it
 * stopped at, its function, `this`, its arguments, how it is resumed and with
 * what, what it stopped for, then its frame.
 * @param {i64} callee the function
 * @param {i64} receiver what `this` is
 * @param {i32} count how many arguments there are
 * @param {i32} args where they are
 * @param {i32} slots how many values its frame holds
 * @returns {i64} it, not yet started
 */
function newCoroutine(callee, receiver, count, args, slots) {
	const state = newScope(0, FRAME + slots, undefinedValue());
	store64(state + 16, fromInt(0));
	store64(state + 24, callee);
	store64(state + 32, receiver);
	store64(state + 40, restArray(count, args, 0));
	return pack(TAG_INTERNAL, state);
}

/**
 * Runs a coroutine up to its next stop.
 * @param {i64} state the coroutine
 * @param {i32} mode `0` to go on, `1` to throw where it stopped, `2` to return there
 * @param {i64} value what it goes on with
 * @returns {i64} what it stopped with, or returned
 */
function resume(state, mode, value) {
	const cell = low32(state);
	store64(cell + 48, fromInt(mode));
	store64(cell + 56, value);
	const top = protect(state);
	const callee = load64(cell + 24);
	const result = callFunction(low32(callee), undefinedValue(), state, 0, 0);
	unprotect(top);
	return result;
}

/**
 * @param {i64} state a coroutine
 * @returns {i32} what it stopped for, `0` once it returned
 */
function stopOf(state) {
	return numberOf(load64(low32(state) + 64)) | 0;
}

/**
 * @param {i64} value `this` of a derived class's constructor
 * @returns {i64} it, once `super()` has returned
 */
function checkThis(value) {
	if (value === holeValue()) {
		fail(FAIL_NO_SUPER, undefinedValue(), undefinedValue());
	}
	return value;
}

/**
 * @param {i64} value a variable's value
 * @param {i64} name its name
 * @returns {i64} it, once the variable is initialized
 */
function checkReady(value, name) {
	if (value === holeValue()) fail(FAIL_UNINITIALIZED, name, undefinedValue());
	return value;
}

/**
 * @param {i64} value what `stepIterator` gives
 * @returns {i64} it, `undefined` once the iterator ended
 */
function orUndefined(value) {
	return value === holeValue() ? undefinedValue() : value;
}

/**
 * @param {i64} iterator an iterator's record
 * @returns {i64} an array of the values it still has
 */
function restOf(iterator) {
	const array = newArray(0, 0);
	const top = protect(array);
	for (;;) {
		const item = stepIterator(iterator);
		if (item === holeValue()) break;
		push(array, item);
	}
	unprotect(top);
	return array;
}

/**
 * An iterator whose steps the program sees, as `yield*` hands them on.
 * @param {i64} value what is iterated
 * @returns {i64} the iterator's record
 */
function startSlowIterator(value) {
	const method = isNullish(value)
		? undefinedValue()
		: get(value, intrinsic(SYMBOL_ITERATOR));
	if (!isCallable(method)) fail(FAIL_NOT_ITERABLE, value, undefinedValue());
	return iteratorOf(
		callWith(
			method,
			value,
			0,
			undefinedValue(),
			undefinedValue(),
			undefinedValue(),
			undefinedValue()
		)
	);
}

/**
 * @param {i64} iterator an iterator's record
 * @returns {i64} the iterator
 */
function iteratorTarget(iterator) {
	return load64(low32(iterator) + ITERATOR);
}

/**
 * @param {i64} iterator an iterator's record
 * @returns {i64} its `next`
 */
function iteratorMethod(iterator) {
	return load64(low32(iterator) + METHOD);
}

/**
 * @param {i64} iterator an iterator's record
 * @returns {i64} its `return`, `undefined` for none
 */
function returnOf(iterator) {
	const method = get(iteratorTarget(iterator), intrinsic(WORD_RETURN));
	return isNullish(method) ? undefinedValue() : method;
}

/**
 * `super.name = value`.
 * @param {i64} home the prototype of the method's home object
 * @param {i64} key the property's key
 * @param {i64} value its new value
 * @param {i64} receiver `this`
 * @param {i32} strict `1` when failing throws
 * @returns {void}
 */
function setSuper(home, key, value, receiver, strict) {
	const from = isObject(home) ? home : receiver;
	if (!setFrom(from, key, value, receiver) && strict !== 0) {
		fail(FAIL_READONLY, keyValue(key), receiver);
	}
}

/**
 * The name of a property that is read, then written: converted once.
 * @param {i64} value what has the property
 * @param {i64} name its name
 * @returns {i64} its key
 */
function keyFor(value, name) {
	return isNullish(value) ? name : toPropertyKey(name);
}

/**
 * Gives an object one half of a private accessor, with the other when it has it.
 * @param {i64} value the object
 * @param {i64} key the private name's key
 * @param {i64} method the getter or setter
 * @param {i32} isGetter `1` for a getter
 * @param {i32} isPair `1` when the class has both
 * @returns {void}
 */
function addPrivateAccessor(value, key, method, isGetter, isPair) {
	if (isPair !== 0 && hasPrivate(value, key)) {
		fillAccessor(value, key, method, isGetter);
		return;
	}
	addPrivate(
		value,
		key,
		isGetter === 0
			? newAccessor(undefinedValue(), method)
			: newAccessor(method, undefinedValue()),
		8
	);
}

/**
 * Defines a class's field on a new object.
 * @param {i64} value the object
 * @param {i64} key the field's key
 * @param {i64} held its value
 * @returns {void}
 */
function defineField(value, key, held) {
	if (!defineData(value, key, held, 7)) {
		fail(FAIL_REDEFINE, keyValue(key), value);
	}
}

/**
 * @param {i64} name a name `for…in` listed
 * @param {i64} value what it goes through
 * @returns {boolean} whether it still has it
 */
function isStillIn(name, value) {
	return has(toObject(value), toKey(name));
}

/**
 * `delete value[name]`.
 * @param {i64} value any value
 * @param {i64} name a property's name
 * @param {i32} strict `1` when failing throws
 * @returns {boolean} whether it is gone
 */
function deleteValue(value, name, strict) {
	const top = protect(value);
	const key = isNullish(value) ? name : toPropertyKey(name);
	unprotect(top);
	return deleteProperty(value, key, strict);
}

/**
 * `#name in value`.
 * @param {i64} value any value
 * @param {i64} key the private name's key
 * @returns {boolean} whether it has it
 */
function isPrivateIn(value, key) {
	if (!isObject(value)) fail(FAIL_IN, key, value);
	return hasPrivate(value, key);
}

/**
 * `{ __proto__: prototype }`.
 * @param {i64} value the object
 * @param {i64} prototype any value
 * @returns {void}
 */
function setLiteralPrototype(value, prototype) {
	if (isObject(prototype) || prototype === nullValue()) {
		setPrototype(value, prototype);
	}
}

/**
 * Lengthens an array by a hole.
 * @param {i64} array an array
 * @returns {void}
 */
function pushHole(array) {
	setData(array, fromNumber(numberOf(dataOf(array)) + 1));
}

/**
 * Throws the error a call of something else than a function is.
 * @param {i64} value what was called
 * @param {i64} name how the source names it
 * @returns {void}
 */
function failCall(value, name) {
	fail(FAIL_NOT_FUNCTION, name, value);
}

/**
 * What a program keeps outside its functions: its literals and other values
 * made once, then its inline caches.
 * @param {i32} count how many values
 * @param {i32} bytes how many bytes the caches take
 * @returns {i32} where they are
 */
function newStatics(count, bytes) {
	const base = allocatePermanent(count * 8 + bytes + 8);
	if (base === 0) trap();
	for (let i = 0; i < count; i++) store64(base + i * 8, holeValue());
	const caches = base + count * 8;
	for (let at = 0; at < bytes; at += 8) store64(caches + at, BigInt(0));
	addRoots(base, count);
	addCaches(caches, bytes);
	return base;
}

/**
 * @param {i32} block a block of `newBlock`
 * @returns {void}
 */
function freeBlock(block) {
	release(block);
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is the hole, which a variable not yet initialized holds
 */
function isHole(value) {
	return value === holeValue();
}

/**
 * @param {i64} state a coroutine
 * @returns {i64} the function it runs
 */
function calleeOf(state) {
	return load64(low32(state) + 24);
}

/**
 * Takes a function's own `prototype` away, as a bound one has none.
 * @param {i64} value a function
 * @returns {void}
 */
function removePrototype(value) {
	removeOwn(value, intrinsic(KEY_PROTOTYPE));
}

module.exports = {
	add,
	addCaches,
	addPrivate,
	addPrivateAccessor,
	addRoots,
	arithmetic,
	call,
	callArray,
	callHook,
	calleeOf,
	checkReady,
	checkThis,
	classOf,
	classPrototype,
	closeIterator,
	collect,
	compare,
	construct,
	constructArray,
	copyProperties,
	createFrom,
	dataOf,
	define,
	defineCached,
	defineData,
	defineField,
	deleteProperty,
	deleteValue,
	extraOf,
	fail,
	failCall,
	failStack,
	foundFlags,
	foundValue,
	freeBlock,
	fromText,
	get,
	getCached,
	getFrom,
	getGlobal,
	getLength,
	getOwn,
	getPrivate,
	getPrototype,
	getValue,
	getterOf,
	has,
	hasPrivate,
	instanceOf,
	intrinsic,
	isBigInt,
	isCallable,
	isConstructor,
	isExtensible,
	isHole,
	isIn,
	isInternal,
	isNullish,
	isObject,
	isPrivateIn,
	isStillIn,
	isSymbol,
	iteratorMethod,
	iteratorOf,
	iteratorTarget,
	join,
	keyFor,
	keyValue,
	linkClass,
	liveCells,
	looseEquals,
	makeLiterals,
	newAccessor,
	newArray,
	newBlock,
	newCoroutine,
	newFunction,
	newObject,
	newPlain,
	newPrivate,
	newScope,
	newStatics,
	newSymbol,
	nextScope,
	objectFlags,
	orUndefined,
	ordinaryHasInstance,
	ownKeys,
	power,
	preventExtensions,
	protect,
	push,
	pushHole,
	remainder,
	remove,
	removePrototype,
	restArray,
	restOf,
	resume,
	returnOf,
	sameValue,
	set,
	setCached,
	setClass,
	setData,
	setExtra,
	setFound,
	setFrom,
	setIntrinsic,
	setLiteralPrototype,
	setObjectFlags,
	setPrivate,
	setPrototype,
	setSuper,
	setValue,
	setterOf,
	sloppyThis,
	spread,
	start,
	startIterator,
	startKeys,
	startSlowIterator,
	stepIterator,
	stopOf,
	strictEquals,
	superOf,
	symbolDescription,
	textOf,
	toBoolean,
	toInt32,
	toInteger,
	toKey,
	toNumber,
	toNumeric,
	toObject,
	toPrimitive,
	toPropertyKey,
	toText,
	typeOf,
	unary,
	unprotect
};
