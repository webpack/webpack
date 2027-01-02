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

/** @import { i32, i64 } from "../ironclad.d.ts" */

const { allocatePermanent, isMarked, markBlock, release } = require("../heap");
const {
	callFunction,
	load32,
	load64,
	low32,
	store32,
	store64,
	trap
} = require("../memory");
const {
	appendElements,
	countOf,
	defineElement,
	elementAt,
	fillHoles,
	findForward,
	hasPlainSpecies,
	joinElements,
	lengthOfObject,
	newArrayOf,
	popElement,
	pushAll,
	replaceElements,
	reverseElements,
	sameValueZero,
	shiftElement,
	sliceElements,
	sortValues
} = require("./arrays");
const {
	bigIntArithmetic,
	bigIntOfNumber,
	bigIntOfText,
	bigIntOfWord,
	bigIntText,
	bigIntUnary,
	compareBigInt,
	isBigIntTrue,
	numberOfBigInt,
	wordOfBigInt,
	wrapBigInt
} = require("./bigints");
const {
	bufferLength,
	bufferMaximum,
	bytesOf,
	copyBuffer,
	copyView,
	countView,
	detach,
	fillView,
	findInView,
	isImmutable,
	isTracking,
	isView,
	makeImmutable,
	moveBytes,
	newBytes,
	readBytes,
	resizeBytes,
	roundElement,
	setView,
	setViewAt,
	sortView,
	toElement,
	viewAt,
	viewGet,
	viewLength,
	viewOffset,
	viewSet,
	writeBytes
} = require("./buffers");
const {
	EPOCH,
	HOME_REALM,
	INTRINSICS,
	IS_ABROAD,
	ITERATION_EPOCH,
	ITERATION_METHOD,
	ITERATION_NEXT,
	OBJECT_ELEMENTS,
	OBJECT_ELEMENT_COUNT,
	STACK_LIMIT,
	STACK_TOP,
	TAG_INTERNAL,
	addCaches,
	addFlags,
	addRoots,
	collect,
	collectAll,
	collectionsRun,
	copyScope,
	countedTextOf,
	fromInt,
	fromNumber,
	fromText,
	holeValue,
	isNullish,
	isObject,
	isString,
	isSymbol,
	liveCells,
	makeLiterals,
	narrowStack,
	newBlock,
	newIntrinsics,
	newScope,
	newSymbol,
	nullValue,
	numberOf,
	pack,
	remember,
	removeFlags,
	startCells,
	stress,
	symbolDescription,
	tagOf,
	textOf,
	touch,
	undefinedValue,
	useStack,
	widenStack
} = require("./cells");
const {
	clearHeld,
	countHeld,
	cursorKey,
	cursorValue,
	deleteHeld,
	getHeld,
	hasHeld,
	markSet,
	moveCursor,
	newCollection,
	newCursor,
	setHeld
} = require("./collections");
const {
	readUnits,
	readUtf8,
	utf8Length,
	viewBytes,
	writeUnits,
	writeUtf8
} = require("./encodings");
const {
	acquireInstance,
	addField,
	addressOfInstance,
	closeInstance,
	countItems,
	endCopies,
	freeView,
	giveInstance,
	handleOf,
	holdFunction,
	kindOf,
	lastCopy,
	lendInstance,
	lendView,
	openInstance,
	pauseCopies,
	readItem,
	readMark,
	readOrder,
	recordOf,
	releaseInstance,
	resumeCopies,
	returnInstance,
	shownAt,
	takeInstance,
	writeMark,
	writeOrder
} = require("./instances");
const {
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
} = require("./interpreter");
const {
	jsonFailure,
	jsonPlace,
	parseJson,
	quoteText,
	writeJson
} = require("./json");
const {
	acos,
	acosh,
	asin,
	asinh,
	atan2,
	atan,
	atanh,
	cbrt,
	ceil,
	clz32,
	cos,
	cosh,
	exp,
	expm1,
	f16round,
	floor,
	fround,
	imul,
	lastPlaceOf,
	log10,
	log1p,
	log2,
	log,
	pow,
	round,
	scaleBy,
	sin,
	sinh,
	sqrt,
	tan,
	tanh,
	trunc
} = require("./math");
const {
	CLASS_ARRAY,
	IS_PROTOTYPE,
	addPrivate,
	call,
	callHook,
	callWith,
	classOf,
	classPrototype,
	construct,
	copyCode,
	copyPlain,
	coroutineShape,
	createFrom,
	createInstance,
	dataOf,
	define,
	defineCached,
	defineData,
	deleteProperty,
	elementIndexes,
	elementPlace,
	enterRealm,
	enumerableNames,
	extraOf,
	fail,
	failStack,
	fillAccessor,
	findGetter,
	findMethod,
	foundFlags,
	foundPlace,
	foundValue,
	functionIndex,
	functionPlace,
	get,
	getCached,
	getFrom,
	getGlobal,
	getLength,
	getOwn,
	getPrivate,
	getPrototype,
	getPrototypeAt,
	getSeen,
	getterOf,
	has,
	hasPrivate,
	homeOf,
	intrinsic,
	isArray,
	isCallable,
	isConstructor,
	isExtensible,
	isFast,
	isListed,
	isRevoked,
	keyValue,
	linkClass,
	listsAlone,
	lockObject,
	lockOf,
	mapArgument,
	moveElements,
	newAccessor,
	newArray,
	newFunction,
	newLiteral,
	newObject,
	newPlain,
	newPrivate,
	newProxy,
	objectFlags,
	ownKeys,
	ownShape,
	preventExtensions,
	protect,
	protectFour,
	protectTwo,
	proxyHandler,
	proxyTarget,
	push,
	realmOf,
	remove,
	removeOwn,
	revokeProxy,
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
	startAgain,
	startKeys,
	startObjects,
	toKey,
	toObject,
	unlockObject,
	unprotect
} = require("./objects");
const {
	add,
	arithmetic,
	compare,
	getValue,
	instanceOf,
	isAtom,
	isBigInt,
	isIn,
	join,
	looseEquals,
	ordinaryHasInstance,
	ordinaryToPrimitive,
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
const {
	quickCharAt,
	quickCodeAt,
	quickElement,
	quickImul,
	quickIncludes,
	quickIndexOf,
	quickMapGet,
	quickMapHas,
	quickMapSet,
	quickPop,
	quickPush,
	quickSetAdd,
	quickSetHas,
	quickSlice,
	quickStartsWith
} = require("./quick");
const {
	findMatch,
	matchEdge,
	matchGroups,
	matchInput,
	matchText
} = require("./regexp-matcher");
const {
	escapePattern,
	findPlain,
	flagsOfPattern,
	isPlainRegExp,
	matchAllTexts,
	newMatch,
	newRegExp,
	nextIndex,
	patternPart,
	pushEdges,
	replaceByText,
	splitByPattern
} = require("./regexp-results");
const { compilePattern } = require("./regexps");
const {
	compareText,
	findLastText,
	findLoneSurrogate,
	findText,
	fixedText,
	isTextAt,
	isTextBefore,
	parseDecimalText,
	parseIntegerText,
	pointAt,
	precisionText,
	radixText,
	readHexadecimal,
	repeatText,
	sliceText,
	splitText,
	textOfPoint,
	textOfUnits,
	trimText,
	unitAt,
	unitTextAt
} = require("./texts");
const { lowerText, normalizeText, upperText } = require("./unicode");

// Places in the table of intrinsics: see `intrinsics.js`.
const ARRAY_PROTOTYPE = 2;
const KEY_PROTOTYPE = 14;
const GLOBAL_OBJECT = 8;
const WORD_NEXT = 78;
const WORD_DONE = 79;
const WORD_VALUE = 80;
const WORD_RETURN = 81;
const SYMBOL_ITERATOR = 98;
const ARRAY_VALUES = 112;
const ARRAY_ITERATOR_PROTOTYPE = 113;
const ARRAY_ITERATOR_NEXT = 114;
const MAP_ENTRIES = 180;
const SET_VALUES = 181;
const MAP_ITERATOR_PROTOTYPE = 182;
const MAP_ITERATOR_NEXT = 183;
const SET_ITERATOR_PROTOTYPE = 184;
const SET_ITERATOR_NEXT = 185;
const ITERATOR_SELF = 186;
const VIEW_VALUES = 268;
// The symbols of the language.
const SHARED_FIRST = 96;
const SHARED_LAST = 111;
const EVALUATOR_REALM = 303;
const HOOK_TRACE = 44;
const HOOK_STACK = 46;

// The classes of `library/maps.js` whose first internal slot is a collection or a cursor.
const CLASS_MAP = 52;
const CLASS_SET = 53;
const CLASS_MAP_ITERATOR = 54;
const CLASS_SET_ITERATOR = 55;

// A block's header: see `heap.js`.
const HEADER = 8;
// An object the library answers for, and a property with a getter or a setter.
const HAS_HOOKS = 16;
// What `markBlock` of `heap.js` marks a copy with, and an error.
const COPY_MARK = 2;
const ERROR_MARK = 4;
const ACCESSOR = 8;
// How much of the stack a realm's library may take as it starts.
const REALM_STACK = 65536;

const FAIL_NOT_ITERABLE = 26;
const FAIL_NOT_AN_OBJECT = 27;
const FAIL_NOT_AN_ITERATOR = 28;
const FAIL_NOT_FUNCTION = 1;
const FAIL_GET_OF_NULLISH = 2;
const FAIL_SET_OF_NULLISH = 3;
const FAIL_READONLY = 4;
const FAIL_UNINITIALIZED = 8;
const FAIL_REDEFINE = 18;
const FAIL_IN = 20;
const FAIL_NO_SUPER = 36;
const FAIL_DETACHED = 92;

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
 * Starts another realm, whose library then fills it. Its symbols of the
 * language are the first one's.
 * @param {i32} isHidden `1` for one whose functions nothing outside calls but through `callWithin`
 * @returns {i32} its table of intrinsics
 */
function newRealm(isHidden) {
	// Half a library could not even say that the stack ended.
	if (load32(STACK_TOP) + REALM_STACK > load32(STACK_LIMIT)) failStack();
	newIntrinsics();
	for (let i = SHARED_FIRST; i <= SHARED_LAST; i++) {
		setIntrinsic(i, load64(load32(HOME_REALM) + i * 8));
	}
	setIntrinsic(
		EVALUATOR_REALM,
		load64(load32(HOME_REALM) + EVALUATOR_REALM * 8)
	);
	store32(IS_ABROAD, isHidden === 0 ? 1 : 0);
	startObjects();
	return load32(INTRINSICS);
}

/**
 * @param {i32} realm a realm's table of intrinsics
 * @param {i32} index a place in it
 * @returns {i64} what is there
 */
function intrinsicOf(realm, index) {
	return load64(realm + index * 8);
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
	if (isUnchanged()) return !getOwn(value, intrinsic(SYMBOL_ITERATOR));
	const does = iteratesWith(
		value,
		ARRAY_VALUES,
		ARRAY_ITERATOR_PROTOTYPE,
		ARRAY_ITERATOR_NEXT
	);
	if (does && !getOwn(value, intrinsic(SYMBOL_ITERATOR))) seeIteration();
	return does;
}

/**
 * @returns {boolean} whether arrays were seen to iterate as they do unless a program changes that, and still do
 */
function isUnchanged() {
	return (
		load32(ITERATION_EPOCH) === load32(EPOCH) &&
		load64(load32(ITERATION_METHOD)) === intrinsic(ARRAY_VALUES) &&
		load64(load32(ITERATION_NEXT)) === intrinsic(ARRAY_ITERATOR_NEXT)
	);
}

/**
 * @returns {boolean} whether an array literal iterates as arrays do unless a program changes that
 */
function iterateUnchanged() {
	return isUnchanged() || isPlainlyIterable(newArray(0, 0));
}

/**
 * Remembers that arrays iterate as they do unless a program changes that, and
 * where it could, until an object all of them read gains or loses a property.
 * @returns {void}
 */
function seeIteration() {
	const array = intrinsic(ARRAY_PROTOTYPE);
	if (!getOwn(array, intrinsic(SYMBOL_ITERATOR))) return;
	store32(ITERATION_METHOD, foundPlace());
	const iterator = intrinsic(ARRAY_ITERATOR_PROTOTYPE);
	if (!getOwn(iterator, intrinsic(WORD_NEXT))) return;
	store32(ITERATION_NEXT, foundPlace());
	let above = iterator;
	while (isObject(above)) {
		addFlags(low32(above), IS_PROTOTYPE);
		above = getPrototype(above);
	}
	addFlags(low32(array), IS_PROTOTYPE);
	store32(ITERATION_EPOCH, load32(EPOCH));
}

/**
 * @param {i64} value an object
 * @param {i32} method the place of the function that is its `@@iterator`
 * @param {i32} prototype the place of the prototype of what that returns
 * @param {i32} next the place of the prototype's own `next`
 * @returns {boolean} whether the program changed none of them
 */
function iteratesWith(value, method, prototype, next) {
	const expected = intrinsic(next);
	return (
		isObject(expected) &&
		isObject(intrinsic(method)) &&
		peek(value, intrinsic(SYMBOL_ITERATOR)) === intrinsic(method) &&
		getOwn(intrinsic(prototype), intrinsic(WORD_NEXT)) &&
		foundValue() === expected &&
		!has(intrinsic(prototype), intrinsic(WORD_RETURN))
	);
}

/**
 * @param {i64} value an object
 * @param {i64} key a key
 * @returns {i64} its property's value, `undefined` when reading that runs code
 */
function peek(value, key) {
	let holder = value;
	while (isObject(holder) && (objectFlags(holder) & HAS_HOOKS) === 0) {
		if (getOwn(holder, key)) {
			return (foundFlags() & ACCESSOR) === 0 ? foundValue() : undefinedValue();
		}
		holder = getPrototype(holder);
	}
	return undefinedValue();
}

/**
 * How to go through a `Map`, a `Set` or an iterator of one without its `next`.
 * @param {i64} value what is iterated
 * @returns {i64} what it gives, as `library/maps.js` numbers it, `undefined` when the program would see a difference
 */
function heldKind(value) {
	const kind = classOf(value);
	if (kind < CLASS_MAP || kind > CLASS_SET_ITERATOR) return undefinedValue();
	const isSet = kind === CLASS_SET || kind === CLASS_SET_ITERATOR;
	const isIterator = kind >= CLASS_MAP_ITERATOR;
	const prototype = isSet ? SET_ITERATOR_PROTOTYPE : MAP_ITERATOR_PROTOTYPE;
	const next = isSet ? SET_ITERATOR_NEXT : MAP_ITERATOR_NEXT;
	const method = isIterator ? ITERATOR_SELF : isSet ? SET_VALUES : MAP_ENTRIES;
	if (
		!iteratesWith(value, method, prototype, next) ||
		(isIterator &&
			(getOwn(value, intrinsic(WORD_NEXT)) ||
				getPrototype(value) !== intrinsic(prototype)))
	) {
		return undefinedValue();
	}
	return isIterator ? extraOf(value) : fromInt(isSet ? 0 : 2);
}

/**
 * @param {i64} cursor a cursor of a collection
 * @param {i64} kind what it gives: keys (`0`), values (`1`) or both (`2`)
 * @returns {i64} the next one, the hole for none
 */
function stepCursor(cursor, kind) {
	if (!moveCursor(cursor)) return holeValue();
	if (numberOf(kind) === 0) return cursorKey(cursor);
	if (numberOf(kind) === 1) return cursorValue(cursor);
	const pair = newArray(0, 0);
	push(pair, cursorKey(cursor));
	push(pair, cursorValue(cursor));
	return pair;
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is a typed array that iterates as those do, with a buffer that still has it
 */
function isPlainView(value) {
	return (
		isView(value) &&
		viewLength(value) !== -1 &&
		iteratesWith(
			value,
			VIEW_VALUES,
			ARRAY_ITERATOR_PROTOTYPE,
			ARRAY_ITERATOR_NEXT
		)
	);
}

/**
 * `GetIterator`.
 * @param {i64} value what is iterated
 * @returns {i64} the iterator's record
 */
function startIterator(value) {
	if (isPlainlyIterable(value) || isPlainView(value)) {
		const record = newScope(0, 5, undefinedValue());
		store64(record + INDEX, fromInt(0));
		store64(record + ITEMS, value);
		return pack(TAG_INTERNAL, record);
	}
	const kind = heldKind(value);
	if (kind !== undefinedValue()) {
		const held = dataOf(value);
		const cursor = classOf(value) < CLASS_MAP_ITERATOR ? newCursor(held) : held;
		const record = newScope(0, 5, undefinedValue());
		store64(record + INDEX, kind);
		store64(record + ITEMS, cursor);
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
		fail(FAIL_NOT_AN_ITERATOR, iterator, undefinedValue());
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
		const object = low32(items);
		if (index < load32(object + OBJECT_ELEMENT_COUNT)) {
			const held = load64(load32(object + OBJECT_ELEMENTS) + (index | 0) * 8);
			if (held !== holeValue()) {
				store64(record + INDEX, fromNumber(index + 1));
				return held;
			}
		}
	}
	if (tagOf(items) === TAG_INTERNAL) {
		const item = stepCursor(items, load64(record + INDEX));
		if (item === holeValue()) store64(record + ENDED, fromInt(1));
		return item;
	}
	if (isObject(items)) {
		const index = numberOf(load64(record + INDEX));
		if (isView(items)) {
			const count = countView(low32(items));
			if (index < count) {
				store64(record + INDEX, fromNumber(index + 1));
				return viewAt(items, index);
			}
			store64(record + ENDED, fromInt(1));
			if (count === -1) {
				fail(FAIL_DETACHED, undefinedValue(), undefinedValue());
			}
			return holeValue();
		}
		if (index < numberOf(dataOf(items))) {
			store64(record + INDEX, fromNumber(index + 1));
			const place = elementPlace(items, fromNumber(index));
			return place === 0 ? get(items, fromNumber(index)) : load64(place);
		}
		store64(record + ENDED, fromInt(1));
		return holeValue();
	}
	const result = nextResult(iterator);
	if (!isObject(result)) return result;
	const top = protect(iterator);
	const value = get(result, intrinsic(WORD_VALUE));
	unprotect(top);
	store64(record + ENDED, undefinedValue());
	return value;
}

/**
 * Asks an iterator for its next result, and marks it as ended for as long as
 * its value was not read: `value` throwing does not close it either.
 * @param {i64} iterator an iterator's record
 * @returns {i64} the result, the hole when it says it is done
 */
function nextResult(iterator) {
	const record = low32(iterator);
	store64(record + ENDED, fromInt(1));
	const method = load64(record + METHOD);
	if (!isCallable(method)) {
		fail(FAIL_NOT_FUNCTION, undefinedValue(), method);
	}
	const top = protect(iterator);
	const result = callWith(
		method,
		load64(record + ITERATOR),
		0,
		undefinedValue(),
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
	if (!isObject(result)) fail(FAIL_NOT_AN_OBJECT, result, undefinedValue());
	protect(result);
	const isDone = toBoolean(get(result, intrinsic(WORD_DONE)));
	unprotect(top);
	return isDone ? holeValue() : result;
}

/**
 * `IteratorStep`, whose value nothing reads.
 * @param {i64} iterator an iterator's record
 * @returns {boolean} whether it had one more
 */
function skipItem(iterator) {
	const record = low32(iterator);
	if (load64(record + ENDED) !== undefinedValue()) return false;
	if (load64(record + ITEMS) !== undefinedValue()) {
		return stepIterator(iterator) !== holeValue();
	}
	if (!isObject(nextResult(iterator))) return false;
	store64(record + ENDED, undefinedValue());
	return true;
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
		load64(record + ITEMS) !== undefinedValue()
	) {
		return;
	}
	store64(record + ENDED, fromInt(1));
	const target = load64(record + ITERATOR);
	const method = get(target, intrinsic(WORD_RETURN));
	if (isNullish(method)) return;
	if (!isCallable(method)) {
		fail(FAIL_NOT_FUNCTION, undefinedValue(), method);
	}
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
	if (isFast(array) && isFast(value) && isPlainlyIterable(value)) {
		const from = countOf(array);
		appendElements(array, value);
		fillHoles(array, from);
		return;
	}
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
	if (copyPlain(target, from, excluded)) return;
	const top = protect(target);
	protect(from);
	protect(excluded);
	const keys = ownKeys(from);
	protect(keys);
	const count = numberOf(dataOf(keys));
	for (let i = 0; i < count; i++) {
		const key = toKey(get(keys, fromInt(i)));
		if (isListed(excluded, key)) continue;
		if (!getOwn(from, key) || (foundFlags() & 2) === 0) continue;
		defineData(target, key, get(from, key), 7);
	}
	unprotect(top);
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
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i64} name how the source names the callee
 * @param {i32} count how many of the arguments below it takes
 * @param {i64} first an argument
 * @param {i64} second another
 * @param {i64} third a third
 * @param {i64} fourth a fourth
 * @returns {i64} what it returned
 */
function callMethod(
	callee,
	receiver,
	name,
	count,
	first,
	second,
	third,
	fourth
) {
	if (!isCallable(callee)) failCall(callee, name);
	return callWith(callee, receiver, count, first, second, third, fourth);
}

/**
 * `callMethod` with nothing, which takes less code where it is called.
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i64} name how the source names the callee
 * @returns {i64} what it returned
 */
function callMethod0(callee, receiver, name) {
	return callMethod(
		callee,
		receiver,
		name,
		0,
		undefinedValue(),
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
}

/**
 * `callMethod` with one argument, which takes less code where it is called.
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i64} name how the source names the callee
 * @param {i64} first an argument
 * @returns {i64} what it returned
 */
function callMethod1(callee, receiver, name, first) {
	return callMethod(
		callee,
		receiver,
		name,
		1,
		first,
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
}

/**
 * `callMethod` with two arguments, which takes less code where it is called.
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i64} name how the source names the callee
 * @param {i64} first an argument
 * @param {i64} second another
 * @returns {i64} what it returned
 */
function callMethod2(callee, receiver, name, first, second) {
	return callMethod(
		callee,
		receiver,
		name,
		2,
		first,
		second,
		undefinedValue(),
		undefinedValue()
	);
}

/**
 * `callMethod` with three arguments, which takes less code where it is called.
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i64} name how the source names the callee
 * @param {i64} first an argument
 * @param {i64} second another
 * @param {i64} third a third
 * @returns {i64} what it returned
 */
function callMethod3(callee, receiver, name, first, second, third) {
	return callMethod(
		callee,
		receiver,
		name,
		3,
		first,
		second,
		third,
		undefinedValue()
	);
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
 * A call with a spread among its arguments.
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i64} args an array the program cannot reach
 * @param {i64} name how the source names it, `null` for what an error says `apply` was given
 * @returns {i64} what it returned
 */
function callSpread(callee, receiver, args, name) {
	if (!isCallable(callee)) failCall(callee, name);
	return callArray(callee, receiver, args);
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
		elementsOf(args),
		0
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
	touch(cell);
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
 * `super.name`.
 * @param {i64} home the prototype of the method's home object
 * @param {i64} key the property's key
 * @param {i64} receiver `this`
 * @returns {i64} its value
 */
function getSuper(home, key, receiver) {
	if (!isObject(home)) fail(FAIL_GET_OF_NULLISH, home, keyValue(key));
	return isString(key)
		? getSeen(home, key, receiver, 0)
		: getFrom(home, key, receiver);
}

/**
 * `super.name = value`, whose name is converted last.
 * @param {i64} home the prototype of the method's home object
 * @param {i64} name the property's name, or its key
 * @param {i64} value its new value
 * @param {i64} receiver `this`
 * @param {i32} strict `1` when failing throws
 * @returns {void}
 */
function setSuper(home, name, value, receiver, strict) {
	if (!isObject(home)) fail(FAIL_SET_OF_NULLISH, home, name);
	const top = protect(home);
	protect(value);
	protect(receiver);
	const key = toPropertyKey(name);
	protect(key);
	if (!setFrom(home, key, value, receiver) && strict !== 0) {
		fail(FAIL_READONLY, keyValue(key), receiver);
	}
	unprotect(top);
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
 * Defines a method or an accessor of a class or an object literal.
 * @param {i64} value the object
 * @param {i64} key the property's key
 * @param {i32} given its attributes, and which fields it has
 * @param {i64} first the method or getter
 * @param {i64} second the setter
 * @returns {void}
 */
function defineMember(value, key, given, first, second) {
	if (!define(value, key, given, first, second)) {
		fail(FAIL_REDEFINE, keyValue(key), value);
	}
}

/**
 * Gives an object one half of a private accessor, with the other when it has it.
 * @param {i64} value the object
 * @param {i64} key the private name's key
 * @param {i64} method the getter or setter
 * @param {i32} isGetter `1` for a getter
 * @param {i32} isSecond `1` when the class has the other half too, given first
 * @returns {void}
 */
function addPrivateAccessor(value, key, method, isGetter, isSecond) {
	if (isSecond !== 0 && hasPrivate(value, key)) {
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
	const object = toObject(value);
	// A proxy was asked for it as it was listed.
	return (objectFlags(object) & 16) !== 0 || has(object, toKey(name));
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
 * @param {i32} bytes how many a program's literals, statics and caches take
 * @returns {i32} where they go
 */
function newStatics(bytes) {
	const base = allocatePermanent(bytes + 8);
	if (base === 0) trap();
	return base;
}

/**
 * Makes room at the start of the heap, before anything else is there, for what
 * the compiler gave fixed addresses.
 * @param {i32} base where that starts, the heap's first block
 * @param {i32} end where it ends
 * @returns {void}
 */
function reserve(base, end) {
	// A program has made room for more already.
	if (load32(0) !== base - HEADER) return;
	if (allocatePermanent(end - base) !== base) trap();
}

/**
 * @param {i32} base where a program's literals and statics are, then its caches
 * @param {i32} count how many values the first two are
 * @param {i32} bytes how many bytes the last ones take
 * @returns {void}
 */
function startStatics(base, count, bytes) {
	for (let i = 0; i < count; i++) store64(base + i * 8, holeValue());
	const caches = base + count * 8;
	for (let at = 0; at < bytes; at += 8) store64(caches + at, BigInt(0));
	addRoots(base, count);
	addCaches(caches, bytes);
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
 * @param {i32} address where a variable modules share is
 * @returns {i64} its value, the hole before it is initialized
 */
function sharedAt(address) {
	return load64(address);
}

/**
 * @param {i64} state a coroutine
 * @returns {i64} the function it runs
 */
function calleeOf(state) {
	return load64(low32(state) + 24);
}

/**
 * @returns {i64} what notes the calls an error is made in, `undefined` in a program that asks no error for them
 */
function traceHook() {
	return intrinsic(HOOK_TRACE);
}

/**
 * @returns {i64} what makes the `stack` of an error, `undefined` in such a program
 */
function stackHook() {
	return intrinsic(HOOK_STACK);
}

/**
 * @param {i64} value a function
 * @returns {i32} the place in the table of its code
 */
function tablePlace(value) {
	return functionIndex(low32(value));
}

/**
 * @param {i64} state a coroutine
 * @returns {i32} which of its stops it is at, by its place among them
 */
function placeOfStop(state) {
	return numberOf(load64(low32(state) + 16)) | 0;
}

/**
 * Takes a function's own `prototype` away, as a bound one has none.
 * @param {i64} value a function
 * @returns {void}
 */
function removePrototype(value) {
	removeOwn(value, intrinsic(KEY_PROTOTYPE));
}

/**
 * Marks what strict code has a copy in, until it frees that.
 * @param {i32} address where the copy is
 * @returns {void}
 */
function markCopy(address) {
	markBlock(address, COPY_MARK);
}

/**
 * Marks an error both strict and dynamic code have, until strict code frees it.
 * @param {i32} address where strict code has it
 * @returns {void}
 */
function markError(address) {
	markBlock(address, ERROR_MARK);
}

/**
 * @param {i32} address where an error `markError` marked was
 * @returns {boolean} whether strict code still has it
 */
function isSharedError(address) {
	return isMarked(address, ERROR_MARK);
}

/**
 * Gives an object hooks, or takes them, which `defineExotic` says the work of.
 * @param {i64} value an object
 * @param {boolean} isOn whether it has them from here on
 * @returns {void}
 */
function guard(value, isOn) {
	const object = low32(value);
	if (isOn) {
		addFlags(object, HAS_HOOKS);
		// So that no cached write goes past them.
		ownShape(object);
	} else {
		removeFlags(object, HAS_HOOKS);
	}
}

/**
 * @param {i32} address where `markCopy` marked a copy
 * @returns {boolean} whether strict code still has it
 */
function isKept(address) {
	return isMarked(address, COPY_MARK);
}

module.exports = {
	acos,
	acosh,
	acquireInstance,
	add,
	addCaches,
	addField,
	addPrivate,
	addPrivateAccessor,
	addRoots,
	addressOfInstance,
	appendElements,
	arithmetic,
	asin,
	asinh,
	atan2,
	atan,
	atanh,
	bigIntArithmetic,
	bigIntOfNumber,
	bigIntOfText,
	bigIntOfWord,
	bigIntText,
	bigIntUnary,
	bufferLength,
	bufferMaximum,
	bytesOf,
	call,
	callArray,
	callHook,
	callMethod0,
	callMethod1,
	callMethod2,
	callMethod3,
	callMethod,
	callRecords,
	callSpread,
	calleeOf,
	catchInterpreted,
	cbrt,
	ceil,
	checkReady,
	checkThis,
	classOf,
	classPrototype,
	clearHeld,
	closeInstance,
	closeIterator,
	clz32,
	collect,
	collectAll,
	collectionsRun,
	compare,
	compareBigInt,
	compareText,
	compilePattern,
	construct,
	constructArray,
	copyBuffer,
	copyCode,
	copyProperties,
	copyView,
	coroutineShape,
	cos,
	cosh,
	countHeld,
	countItems,
	countedTextOf,
	createFrom,
	createInstance,
	cursorKey,
	cursorValue,
	dataOf,
	define,
	defineCached,
	defineData,
	defineElement,
	defineField,
	defineMember,
	deleteHeld,
	deleteProperty,
	deleteValue,
	detach,
	edgeOfCode,
	elementAt,
	elementIndexes,
	endCopies,
	enterInterpreted,
	enterRealm,
	enumerableNames,
	escapePattern,
	exp,
	expm1,
	extraOf,
	f16round,
	fail,
	failCall,
	failStack,
	fillView,
	findCall,
	findForward,
	findGetter,
	findInView,
	findLastText,
	findLoneSurrogate,
	findMatch,
	findMethod,
	findPlain,
	findText,
	fixedText,
	flagsOfPattern,
	floor,
	foundFlags,
	foundValue,
	freeBlock,
	freeView,
	fromText,
	fround,
	functionIndex,
	functionPlace,
	get,
	getCached,
	getFrom,
	getGlobal,
	getHeld,
	getLength,
	getOwn,
	getPrivate,
	getPrototype,
	getPrototypeAt,
	getSuper,
	getValue,
	getterOf,
	giveInstance,
	guard,
	handleOf,
	has,
	hasHeld,
	hasPlainSpecies,
	hasPrivate,
	holdFunction,
	homeOf,
	imul,
	instanceOf,
	interpret,
	interpretedCode,
	intrinsic,
	intrinsicOf,
	isArray,
	isAtom,
	isBigInt,
	isBigIntTrue,
	isCallable,
	isConstructor,
	isExtensible,
	isFast,
	isHole,
	isImmutable,
	isIn,
	isInternal,
	isKept,
	isNullish,
	isObject,
	isPlainRegExp,
	isPlainlyIterable,
	isPrivateIn,
	isRevoked,
	isSharedError,
	isStillIn,
	isSymbol,
	isTextAt,
	isTextBefore,
	isTracking,
	isView,
	iterateUnchanged,
	iteratorMethod,
	iteratorOf,
	iteratorTarget,
	join,
	joinElements,
	jsonFailure,
	jsonPlace,
	keyFor,
	keyValue,
	kindOf,
	lastCopy,
	lastPlaceOf,
	lendInstance,
	lendView,
	lengthOfObject,
	linkClass,
	listsAlone,
	liveCells,
	lockObject,
	lockOf,
	log10,
	log1p,
	log2,
	log,
	looseEquals,
	lowerText,
	makeImmutable,
	makeLiterals,
	mapArgument,
	markCopy,
	markError,
	markSet,
	matchAllTexts,
	matchEdge,
	matchGroups,
	matchInput,
	matchText,
	moveBytes,
	moveCursor,
	moveElements,
	narrowStack,
	newAccessor,
	newArray,
	newArrayOf,
	newBlock,
	newBytes,
	newCode,
	newCollection,
	newCoroutine,
	newCursor,
	newFunction,
	newInterpreted,
	newLiteral,
	newMatch,
	newObject,
	newPlain,
	newPrivate,
	newProxy,
	newRealm,
	newRegExp,
	newScope,
	newStatics,
	newSymbol,
	nextIndex,
	nextScope,
	normalizeText,
	numberOfBigInt,
	objectFlags,
	openInstance,
	orUndefined,
	ordinaryHasInstance,
	ordinaryToPrimitive,
	ownKeys,
	parseDecimalText,
	parseIntegerText,
	parseJson,
	patternPart,
	pauseCopies,
	placeOfStop,
	placeOfWait,
	pointAt,
	popElement,
	pow,
	precisionText,
	preventExtensions,
	protect,
	protectFour,
	protectTwo,
	proxyHandler,
	proxyTarget,
	push,
	pushAll,
	pushEdges,
	pushHole,
	quickCharAt,
	quickCodeAt,
	quickElement,
	quickImul,
	quickIncludes,
	quickIndexOf,
	quickMapGet,
	quickMapHas,
	quickMapSet,
	quickPop,
	quickPush,
	quickSetAdd,
	quickSetHas,
	quickSlice,
	quickStartsWith,
	quoteText,
	radixText,
	readBytes,
	readHexadecimal,
	readItem,
	readMark,
	readOrder,
	readUnits,
	readUtf8,
	realmOf,
	recordOf,
	releaseInstance,
	remainder,
	remember,
	remove,
	removeOwn,
	removePrototype,
	repeatText,
	replaceByText,
	replaceElements,
	reserve,
	resizeBytes,
	restArray,
	restOf,
	resume,
	resumeCopies,
	returnInstance,
	returnOf,
	reverseElements,
	revokeProxy,
	round,
	roundElement,
	sameValue,
	sameValueZero,
	scaleBy,
	set,
	setCached,
	setClass,
	setData,
	setExtra,
	setFound,
	setFrom,
	setHeld,
	setIntrinsic,
	setLiteralPrototype,
	setObjectFlags,
	setPrivate,
	setPrototype,
	setSuper,
	setValue,
	setView,
	setViewAt,
	setterOf,
	sharedAt,
	shiftElement,
	shownAt,
	sin,
	sinh,
	skipItem,
	sliceElements,
	sliceText,
	sloppyThis,
	sortValues,
	sortView,
	sourceOfCode,
	splitByPattern,
	splitText,
	spread,
	sqrt,
	stackHook,
	start,
	startAgain,
	startInterpreted,
	startIterator,
	startKeys,
	startSlowIterator,
	startStatics,
	stepIterator,
	stopOf,
	stress,
	strictEquals,
	superOf,
	symbolDescription,
	tablePlace,
	tailOfCode,
	takeInstance,
	tan,
	tanh,
	textOf,
	textOfPoint,
	textOfUnits,
	toBoolean,
	toElement,
	toInt32,
	toInteger,
	toKey,
	toNumber,
	toNumeric,
	toObject,
	toPrimitive,
	toPropertyKey,
	toText,
	traceHook,
	trimText,
	trunc,
	typeOf,
	unary,
	unitAt,
	unitTextAt,
	unlockObject,
	unprotect,
	upperText,
	useStack,
	utf8Length,
	viewAt,
	viewBytes,
	viewGet,
	viewLength,
	viewOffset,
	viewSet,
	widenStack,
	wordOfBigInt,
	wrapBigInt,
	writeBytes,
	writeJson,
	writeMark,
	writeOrder,
	writeUnits,
	writeUtf8
};
