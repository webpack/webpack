/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The objects of the dynamic mode. An object has a shape, which names its
 * properties and their slots and is shared by the objects built alike, and a
 * vector of elements for its array indexes. A property is named by its key: an
 * atom, a symbol, or the number an array index is.
 */

/** @import { f64, i32, i64 } from "../ironclad.d.ts" */

const { allocate, release } = require("../heap");
const {
	callFunction,
	load32,
	load64,
	low32,
	store16,
	store32,
	store64,
	throwValue,
	trap
} = require("../memory");
const { stringCharCodeAt } = require("../strings");
const {
	countView,
	hasFixedLength,
	indexOfKey,
	isImmutable,
	setViewAt,
	viewAt
} = require("./buffers");
const {
	ACCESSOR_GETTER,
	ACCESSOR_SETTER,
	ACCESSOR_SIZE,
	COLLECTION_LIVE,
	COLLECT_DUE,
	CROSSING,
	ENTRY_LIMIT,
	ENTRY_SIZE,
	EPOCH,
	FLAGS,
	HOME_REALM,
	INTRINSICS,
	IS_ABROAD,
	IS_CALLABLE,
	KIND_ACCESSOR,
	KIND_OBJECT,
	KIND_SHAPE,
	KIND_TABLE,
	LIKELY_METHOD,
	LOOKUPS,
	OBJECT_CLASS,
	OBJECT_DATA,
	OBJECT_ELEMENTS,
	OBJECT_ELEMENT_CAPACITY,
	OBJECT_ELEMENT_COUNT,
	OBJECT_EXTRA,
	OBJECT_ROOT_SHAPE,
	OBJECT_SHAPE,
	OBJECT_SIZE,
	OBJECT_SLOTS,
	OBJECT_SLOT_CAPACITY,
	PLAIN_EPOCH,
	SCOPE_SLOTS,
	SCRATCH,
	SHAPES,
	SHAPE_CHILD,
	SHAPE_COUNT,
	SHAPE_PROTOTYPE,
	SHAPE_SIBLING,
	SHAPE_SIZE,
	SHAPE_TABLE,
	STACK_LIMIT,
	STACK_TOP,
	STRING_INDEX,
	TABLE_BUCKETS,
	TABLE_CAPACITY,
	TABLE_ENTRIES,
	TABLE_SIZE,
	TABLE_USED,
	TAG_BIGINT,
	TAG_BOOLEAN,
	TAG_EMPTY,
	TAG_INTERNAL,
	TAG_OBJECT,
	TAG_STRING,
	TAG_SYMBOL,
	VIEW_SIZE,
	addFlags,
	collect,
	copyFew,
	countBytes,
	flagsOf,
	fromInt,
	fromNumber,
	fromUnit,
	holeValue,
	intern,
	isNullish,
	isNumber,
	isObject,
	isString,
	isSymbol,
	leaveGap,
	lengthOf,
	newBlock,
	newCell,
	newListed,
	newScope,
	newSymbol,
	nullValue,
	numberOf,
	openReserve,
	pack,
	sameBigInt,
	tagOf,
	textOf,
	textOfNumber,
	touch,
	undefinedValue
} = require("./cells");
const { failField, readField, writeField } = require("./instances");

// What an object may do, its cell's flags beside `IS_CALLABLE`, which is 2.
const NOT_EXTENSIBLE = 1;
const IS_CONSTRUCTOR = 4;
const IS_PROTOTYPE = 8;
const HAS_HOOKS = 16;
const SLOW_ELEMENTS = 32;
const LENGTH_READONLY = 64;
// It throws when called without `new`.
const IS_CLASS = 128;
// Its constructor makes `this` itself: a derived class's or a built-in's.
const MAKES_THIS = 256;
// What `bind` returned.
const IS_BOUND = 512;
// A place in the program has noted that it is the method called there.
const IS_NOTED = 2048;
// What a function of another realm than the first keeps past its first slots:
// the place of its own code in the table, and its realm.
const FUNCTION_INDEX = 88;
const FUNCTION_REALM = 92;
// `IS_SLOPPY`, 1024, is a function's written outside strict mode, for `library/`.

// It is a typed array, whose elements `buffers.js` reads and writes.
const IS_VIEW = 16384;
// It is a strict class's instance, whose fields `instances.js` reads and writes.
const IS_INSTANCE = 32768;
// It answers for its properties in a way of its own.
const IS_EXOTIC = HAS_HOOKS | IS_VIEW;

// How many slots an object starts with, a function, and one with something past
// them; the least a literal has, and the most a cell of `MOST_CELL` bytes.
const FIRST_SLOTS = 5;
const FUNCTION_SLOTS = 3;
const VIEW_SLOTS = 4;
const LEAST_SLOTS = 3;
const MOST_SLOTS = 57;

// A shape one object has to itself, changed in place.
const IS_DICTIONARY = 1;
// Such a shape that a cache names, so that it ends with what the cache knows.
const IS_CACHED = 2;
const SHAPE_DELETED = 28;
const SHAPE_LIMIT = 256;

// Flags of a function whose call makes a coroutine, which the library runs.
const IS_GENERATOR = 4096;
const IS_ASYNC = 8192;

// The classes the runtime itself tells apart; `library/` numbers the others.
const CLASS_OBJECT = 0;
const CLASS_ARRAY = 1;
const CLASS_FUNCTION = 2;
const CLASS_BOOLEAN = 4;
const CLASS_NUMBER = 5;
const CLASS_STRING = 6;
const CLASS_SYMBOL = 7;
const CLASS_BIGINT = 8;
const CLASS_ARGUMENTS = 9;
const CLASS_PROXY = 40;
// The place in the table of intrinsics `library/strict-values.js` fills.
const STRICT_CONSTANTS = 410;
// What a locked object keeps, after the two slots a proxy has.
const LOCK_COUNT = 6;
const LOCKED_DATA = 32;
const LOCKED_EXTRA = 40;
const LOCKED_CLASS = 48;
const LOCKED_FLAGS = 56;
// A `DataView`, then the typed arrays.
const CLASS_DATA_VIEW = 92;
const CLASS_BIGUINT64_ARRAY = 104;
// The payload, with a slot added, of what an element of `arguments` holds
// when that slot of a scope, a parameter's, has its value.
const MAPPED = 8;

// A property's attributes.
const WRITABLE = 1;
const ENUMERABLE = 2;
const CONFIGURABLE = 4;
const PLAIN = 7;
const ACCESSOR = 8;
// A handle's own, a field of its instance: its slot has the field's number. No
// other object has one, so no other has a handle's shape.
const FIELD = 1024;
// The payload of what a field is found as that dynamic code cannot read.
const UNREADABLE = 5;
// Which fields a descriptor has, above its attributes.
const HAS_WRITABLE = 16;
const HAS_ENUMERABLE = 32;
const HAS_CONFIGURABLE = 64;
const HAS_VALUE = 128;
const HAS_GETTER = 256;
const HAS_SETTER = 512;
const HAS_ALL = 240;

// Places in the table of intrinsics; `library/` fills those from 0 on.
const OBJECT_PROTOTYPE = 0;
const FUNCTION_PROTOTYPE = 1;
const ARRAY_PROTOTYPE = 2;
const STRING_PROTOTYPE = 3;
const NUMBER_PROTOTYPE = 4;
const BOOLEAN_PROTOTYPE = 5;
const SYMBOL_PROTOTYPE = 6;
const BIGINT_PROTOTYPE = 7;
const GLOBAL_OBJECT = 8;
const NULL_ROOT = 9;
const FUNCTION_SHAPE = 10;
const CONSTRUCTOR_SHAPE = 11;
const KEY_LENGTH = 12;
const KEY_NAME = 13;
const KEY_PROTOTYPE = 14;
const KEY_CONSTRUCTOR = 15;
const GLOBAL_LEXICALS = 16;
const CLASS_SHAPE = 17;
// `undefined`, where a property nothing has is found.
const NOTHING = 290;
const GENERATOR_SHAPE = 210;
const ASYNC_SHAPE = 211;
const ASYNC_GENERATOR_SHAPE = 212;
const GENERATOR_PROTOTYPE = 213;
const ASYNC_GENERATOR_PROTOTYPE = 214;
// What `%TypedArray%.prototype.length` holds, its getter.
const VIEW_LENGTH_ACCESSOR = 251;
// The getters of `size` of a `Map` and a `Set`: see `library/maps.js`.
const MAP_SIZE = 429;
const SET_SIZE = 430;
const CLASS_MAP = 52;
const CLASS_SET = 53;
// The functions of `library/` the runtime calls.
const HOOK_FAIL = 32;
const HOOK_GET_OWN = 33;
const HOOK_DEFINE = 34;
const HOOK_HAS = 35;
const HOOK_GET = 36;
const HOOK_SET = 37;
const HOOK_DELETE = 38;
const HOOK_KEYS = 39;
const HOOK_GET_PROTOTYPE = 40;
const HOOK_SET_PROTOTYPE = 41;
const HOOK_IS_EXTENSIBLE = 42;
const HOOK_PREVENT_EXTENSIONS = 43;
const HOOK_ARRAY_LENGTH = 150;

// What went wrong, which `library/errors.js` puts in words.
// What `chargeStack` counts, a third of what each path was seen to take.
const GETTER_CHARGE = 248;
const CALL_CHARGE = 192;
const CONSTRUCT_CHARGE = 64;

// How far a walk up the prototypes goes before it is taken for an endless one.
const MOST_PROTOTYPES = 1048576;
// The most elements a block of them holds.
const MOST_ELEMENTS = 134217728;

const FAIL_NOT_FUNCTION = 1;
const FAIL_GET_OF_NULLISH = 2;
const FAIL_SET_OF_NULLISH = 3;
const FAIL_READONLY = 4;
const FAIL_NOT_EXTENSIBLE = 5;
const FAIL_NO_SETTER = 6;
const FAIL_UNINITIALIZED = 8;
const FAIL_DELETE = 7;
const FAIL_STACK = 14;
const FAIL_NOT_CONSTRUCTOR = 16;
const FAIL_ARRAY_LENGTH = 19;
const FAIL_TO_OBJECT = 29;
const FAIL_HERITAGE = 30;
const FAIL_PROTOTYPE = 31;
const FAIL_NO_PRIVATE = 32;
const FAIL_PRIVATE_TWICE = 33;
const FAIL_PRIVATE_READONLY = 34;
const FAIL_REVOKED = 40;
const FAIL_PRIVATE_FROZEN = 41;
const FAIL_NO_PRIVATE_TO_SET = 42;
const FAIL_NO_PRIVATE_GETTER = 43;
const FAIL_NO_PRIVATE_SETTER = 44;
const FAIL_FIELD = 170;

/**
 * @param {i32} index a place in the table of intrinsics
 * @returns {i64} what is there
 */
function intrinsic(index) {
	return load64(load32(INTRINSICS) + index * 8);
}

/**
 * @param {i32} index a place in the table of intrinsics
 * @param {i64} value what goes there
 * @returns {void}
 */
function setIntrinsic(index, value) {
	store64(load32(INTRINSICS) + index * 8, value);
}

/**
 * Keeps a value alive while the program is called back.
 * @param {i64} value the value
 * @returns {i32} what `unprotect` takes once it is done with
 */
function protect(value) {
	const top = load32(STACK_TOP);
	store64(top, value);
	store32(STACK_TOP, top + 8);
	return top;
}

/**
 * @param {i64} first a value
 * @param {i64} second another
 * @returns {i32} what `unprotect` takes once they are done with
 */
function protectTwo(first, second) {
	const top = protect(first);
	protect(second);
	return top;
}

/**
 * @param {i64} first a value
 * @param {i64} second another
 * @param {i64} third a third
 * @param {i64} fourth a fourth
 * @returns {i32} what `unprotect` takes once they are done with
 */
function protectFour(first, second, third, fourth) {
	const top = protectTwo(first, second);
	protectTwo(third, fourth);
	return top;
}

/**
 * @param {i32} top what `protect` returned
 * @returns {void}
 */
function unprotect(top) {
	store32(STACK_TOP, top);
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it can be called
 */
function isCallable(value) {
	return isObject(value) && (flagsOf(low32(value)) & IS_CALLABLE) !== 0;
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether `new` takes it
 */
function isConstructor(value) {
	return isObject(value) && (flagsOf(low32(value)) & IS_CONSTRUCTOR) !== 0;
}

/**
 * Counts what the runtime takes of the engine's stack before it calls back into
 * the program, or a getter that calls itself would run out of that first.
 * @param {i32} bytes a third of it
 * @returns {i32} what `unprotect` takes
 */
function chargeStack(bytes) {
	const top = load32(STACK_TOP);
	store32(STACK_TOP, leaveGap(top, bytes));
	return top;
}

/**
 * Calls back into the program, whose stack holds what the call needs.
 * @param {i64} callee a callable object
 * @param {i64} receiver what `this` is
 * @param {i64} newTarget what `new.target` is
 * @param {i32} count how many arguments there are
 * @param {i32} args where they are, on the stack
 * @returns {i64} what it returned
 */
function invoke(callee, receiver, newTarget, count, args) {
	const top = load32(STACK_TOP);
	store64(top, callee);
	store64(top + 8, receiver);
	store64(top + 16, newTarget);
	store32(STACK_TOP, leaveGap(top + 24, 56));
	if (top > load32(STACK_LIMIT)) failStack();
	const result = callFunction(low32(callee), receiver, newTarget, count, args);
	store32(STACK_TOP, top);
	return result;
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
 * What a function does as it starts when its frame would be past what
 * `ENTRY_LIMIT` says: it throws, or collects and may start again.
 * @param {i32} top where its frame would end
 * @returns {void}
 */
function startAgain(top) {
	if (top > load32(STACK_LIMIT)) failStack();
	if (load32(COLLECT_DUE) !== 0) collect();
	store32(ENTRY_LIMIT, load32(STACK_LIMIT));
}

/**
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i32} count how many arguments there are
 * @param {i32} args where they are, on the stack
 * @returns {i64} what it returned
 */
function call(callee, receiver, count, args) {
	if (!isCallable(callee)) {
		fail(FAIL_NOT_FUNCTION, undefinedValue(), callee);
	}
	return invoke(callee, receiver, undefinedValue(), count, args);
}

/**
 * @param {i64} callee what is called
 * @param {i64} receiver what `this` is
 * @param {i32} count how many of the arguments below it takes
 * @param {i64} first an argument
 * @param {i64} second another
 * @param {i64} third a third
 * @param {i64} fourth a fourth
 * @returns {i64} what it returned
 */
function callWith(callee, receiver, count, first, second, third, fourth) {
	if (!isCallable(callee)) {
		fail(FAIL_NOT_FUNCTION, undefinedValue(), callee);
	}
	const top = load32(STACK_TOP);
	store64(top, first);
	store64(top + 8, second);
	store64(top + 16, third);
	store64(top + 24, fourth);
	store32(STACK_TOP, leaveGap(top + 32, CALL_CHARGE));
	const result = invoke(callee, receiver, undefinedValue(), count, top);
	store32(STACK_TOP, top);
	return result;
}

/**
 * Calls a function of `library/`.
 * @param {i32} index its place in the table of intrinsics
 * @param {i32} count how many of the arguments below it takes
 * @param {i64} first an argument
 * @param {i64} second another
 * @param {i64} third a third
 * @param {i64} fourth a fourth
 * @returns {i64} what it returned
 */
function callHook(index, count, first, second, third, fourth) {
	const hook = intrinsic(index);
	if (!isCallable(hook)) trap();
	return callWith(hook, undefinedValue(), count, first, second, third, fourth);
}

/**
 * Throws an error of the language.
 * @param {i32} what what went wrong, one of `FAIL_*`
 * @param {i64} first a value its message names
 * @param {i64} second another
 * @returns {void}
 */
function fail(what, first, second) {
	throwValue(
		callHook(HOOK_FAIL, 3, fromInt(what), first, second, undefinedValue())
	);
	trap();
}

/**
 * @param {i64} callee what `new` is given
 * @param {i64} newTarget what `new.target` is
 * @param {i32} count how many arguments there are
 * @param {i32} args where they are, on the stack
 * @param {i32} name where the source's name of what it is given is, `0` for none
 * @returns {i64} the object made
 */
function construct(callee, newTarget, count, args, name) {
	if (!isConstructor(callee)) {
		const text = name === 0 ? undefinedValue() : load64(name);
		fail(FAIL_NOT_CONSTRUCTOR, callee, text);
	}
	const top = chargeStack(CONSTRUCT_CHARGE);
	if ((flagsOf(low32(callee)) & MAKES_THIS) !== 0) {
		const own = invoke(callee, holeValue(), newTarget, count, args);
		unprotect(top);
		return own;
	}
	protect(callee);
	protect(newTarget);
	const made = createFrom(newTarget, OBJECT_PROTOTYPE, CLASS_OBJECT);
	protect(made);
	const result = invoke(callee, made, newTarget, count, args);
	unprotect(top);
	return isObject(result) ? result : made;
}

/**
 * The object a class's constructor is called on. A class keeps its `prototype`,
 * so the cache of the place in the program keeps its instances' first shape.
 * @param {i64} callee a class without a parent
 * @param {i32} cache the place's cache
 * @returns {i64} the object
 */
function createInstance(callee, cache) {
	if (load32(cache) === low32(callee)) {
		return pack(TAG_OBJECT, newObjectOf(load32(cache + 4), CLASS_OBJECT));
	}
	const made = createFrom(callee, OBJECT_PROTOTYPE, CLASS_OBJECT);
	store32(cache, low32(callee));
	store32(cache + 4, load32(low32(made) + OBJECT_SHAPE));
	return made;
}

/**
 * An object literal whose properties are names and values, all known. The
 * cache of the place in the program keeps its shape and the realm it is of.
 * @param {i32} count how many properties it has, one at least
 * @param {i32} from where their values are, on the stack
 * @param {i32} keys where their names are
 * @param {i32} cache the place's cache
 * @returns {i64} the object
 */
function newLiteral(count, from, keys, cache) {
	const known = load32(cache);
	if (known !== 0 && load32(cache + 4) === load32(INTRINSICS)) {
		const object = newObjectWith(
			known,
			CLASS_OBJECT,
			count < LEAST_SLOTS ? LEAST_SLOTS : count
		);
		const slots = load32(object + OBJECT_SLOTS);
		for (let at = 0; at < count * 8; at += 8) {
			store64(slots + at, load64(from + at));
		}
		return pack(TAG_OBJECT, object);
	}
	const made = newPlain();
	for (let i = 0; i < count; i++) {
		defineData(made, load64(keys + i * 8), load64(from + i * 8), PLAIN);
	}
	const shape = load32(low32(made) + OBJECT_SHAPE);
	if ((flagsOf(shape) & IS_DICTIONARY) === 0) {
		store32(cache, shape);
		store32(cache + 4, load32(INTRINSICS));
	}
	return made;
}

/**
 * `OrdinaryCreateFromConstructor`.
 * @param {i64} newTarget a constructor
 * @param {i32} fallback the intrinsic that is the prototype when it names none
 * @param {i32} kind the new object's class
 * @returns {i64} a new object
 */
function createFrom(newTarget, fallback, kind) {
	const constructor = low32(newTarget);
	// Every constructor has it as its third property, and none can lose it.
	const own = load64(load32(constructor + OBJECT_SLOTS) + 16);
	const isThird =
		(flagsOf(constructor) & HAS_HOOKS) === 0 &&
		load32(load32(constructor + OBJECT_SHAPE) + SHAPE_COUNT) > 2 &&
		load64(entryAt(load32(constructor + OBJECT_SHAPE), 2)) ===
			intrinsic(KEY_PROTOTYPE);
	const prototype =
		isThird && isObject(own) ? own : get(newTarget, intrinsic(KEY_PROTOTYPE));
	if (isObject(prototype)) return newObject(prototype, kind);
	const realm = realmOf(newTarget);
	if (realm === 0) fail(FAIL_REVOKED, fromInt(1), undefinedValue());
	return newObject(load64(realm + fallback * 8), kind);
}

/**
 * @param {i64} key a key
 * @returns {i32} a hash of it
 */
function hashOf(key) {
	const mixed = low32(key) ^ low32(key >> BigInt(29));
	return (mixed >>> 4) ^ mixed ^ (mixed >>> 17);
}

/**
 * @param {i32} capacity how many properties it has room for, a power of two
 * @returns {i32} a new table of properties
 */
function newTable(capacity) {
	const table = newCell(KIND_TABLE, TABLE_SIZE);
	store32(table + TABLE_CAPACITY, capacity);
	store32(table + TABLE_ENTRIES, newBlock(capacity * ENTRY_SIZE));
	const buckets = newBlock(capacity * 4);
	for (let i = 0; i < capacity; i++) store32(buckets + i * 4, -1);
	store32(table + TABLE_BUCKETS, buckets);
	return table;
}

/**
 * @param {i32} table a table with room for one more
 * @param {i64} key the property's key
 * @param {i32} flags its attributes
 * @returns {void}
 */
function appendEntry(table, key, flags) {
	const index = load32(table + TABLE_USED);
	const entry = load32(table + TABLE_ENTRIES) + index * ENTRY_SIZE;
	const bucket =
		load32(table + TABLE_BUCKETS) +
		(hashOf(key) & (load32(table + TABLE_CAPACITY) - 1)) * 4;
	touch(table);
	store64(entry, key);
	store32(entry + 8, flags);
	store32(entry + 12, load32(bucket));
	store32(bucket, index);
	store32(table + TABLE_USED, index + 1);
}

/**
 * @param {i32} table a table
 * @param {i32} count how many of its properties to copy
 * @param {i32} capacity how many the copy has room for
 * @returns {i32} the copy
 */
function copyTable(table, count, capacity) {
	const copy = newTable(capacity);
	const entries = load32(table + TABLE_ENTRIES);
	for (let i = 0; i < count; i++) {
		const entry = entries + i * ENTRY_SIZE;
		const key = load64(entry);
		if (key === holeValue()) {
			const used = load32(copy + TABLE_USED);
			store64(load32(copy + TABLE_ENTRIES) + used * ENTRY_SIZE, key);
			store32(copy + TABLE_USED, used + 1);
		} else {
			appendEntry(copy, key, load32(entry + 8));
		}
	}
	return copy;
}

/**
 * @param {i32} prototype the objects' prototype, `0` for none
 * @param {i32} table its properties
 * @param {i32} count how many of them are its own
 * @returns {i32} a new shape
 */
function newShape(prototype, table, count) {
	const shape = newListed(KIND_SHAPE, SHAPE_SIZE, SHAPES);
	store32(shape + SHAPE_PROTOTYPE, prototype);
	store32(shape + SHAPE_TABLE, table);
	store32(shape + SHAPE_COUNT, count);
	return shape;
}

/**
 * @param {i64} prototype an object or `null`
 * @returns {i32} the shape of a new object with that prototype
 */
function rootShape(prototype) {
	if (!isObject(prototype)) {
		const known = intrinsic(NULL_ROOT);
		if (tagOf(known) === TAG_INTERNAL) return low32(known);
		const shape = newShape(0, newTable(4), 0);
		setIntrinsic(NULL_ROOT, pack(TAG_INTERNAL, shape));
		return shape;
	}
	const object = low32(prototype);
	const known = load32(object + OBJECT_ROOT_SHAPE);
	if (known !== 0) return known;
	const shape = newShape(object, newTable(4), 0);
	store32(object + OBJECT_ROOT_SHAPE, shape);
	addFlags(object, IS_PROTOTYPE);
	return shape;
}

/**
 * @param {i32} shape its shape
 * @param {i32} kind its class
 * @returns {i32} a new object without properties
 */
function newObjectOf(shape, kind) {
	if (kind < CLASS_FUNCTION) return newObjectWith(shape, kind, FIRST_SLOTS);
	const isView = kind >= CLASS_DATA_VIEW && kind <= CLASS_BIGUINT64_ARRAY;
	const isFunction = kind === CLASS_FUNCTION;
	if (!isView && (!isFunction || load32(IS_ABROAD) === 0)) {
		return newObjectWith(
			shape,
			kind,
			isFunction ? FUNCTION_SLOTS : FIRST_SLOTS
		);
	}
	const object = newCell(KIND_OBJECT, OBJECT_SIZE + VIEW_SLOTS * 8 + VIEW_SIZE);
	if (isView && kind !== CLASS_DATA_VIEW) addFlags(object, IS_VIEW);
	store32(object + OBJECT_SHAPE, shape);
	store32(object + OBJECT_SLOTS, object + OBJECT_SIZE);
	store32(object + OBJECT_SLOT_CAPACITY, VIEW_SLOTS);
	store32(object + OBJECT_CLASS, kind);
	return object;
}

/**
 * @param {i32} shape its shape
 * @param {i32} kind its class, no view
 * @param {i32} count how many slots it has room for, which an array has for its elements
 * @returns {i32} a new object without properties
 */
function newObjectWith(shape, kind, count) {
	// An odd number of them fills a cell's last 16 bytes.
	const room = count | 1;
	const isApart = room > MOST_SLOTS;
	const object = newCell(
		KIND_OBJECT,
		OBJECT_SIZE + (isApart ? FIRST_SLOTS : room) * 8
	);
	const slots = isApart ? newBlock(room * 8) : object + OBJECT_SIZE;
	store32(object + OBJECT_SHAPE, shape);
	store32(object + OBJECT_CLASS, kind);
	if (kind === CLASS_ARRAY) {
		store32(object + OBJECT_SLOTS, object + OBJECT_SIZE);
		store32(object + OBJECT_ELEMENTS, slots);
		store32(object + OBJECT_ELEMENT_CAPACITY, room);
	} else {
		store32(object + OBJECT_SLOTS, slots);
		store32(object + OBJECT_SLOT_CAPACITY, room);
	}
	return object;
}

/**
 * @param {i64} prototype its prototype, an object or `null`
 * @param {i32} kind its class
 * @returns {i64} a new object without properties
 */
function newObject(prototype, kind) {
	const object = newObjectOf(rootShape(prototype), kind);
	if (kind === CLASS_ARRAY) store64(object + OBJECT_DATA, fromInt(0));
	return pack(TAG_OBJECT, object);
}

/**
 * @returns {i64} `{}`
 */
function newPlain() {
	return newObject(intrinsic(OBJECT_PROTOTYPE), CLASS_OBJECT);
}

/**
 * @param {i32} count its length
 * @param {i32} from where its elements are, `0` to leave holes
 * @returns {i64} a new array
 */
function newArray(count, from) {
	const object = newObjectWith(
		rootShape(intrinsic(ARRAY_PROTOTYPE)),
		CLASS_ARRAY,
		count < FIRST_SLOTS ? FIRST_SLOTS : count
	);
	const elements = load32(object + OBJECT_ELEMENTS);
	store64(object + OBJECT_DATA, fromInt(count));
	store32(object + OBJECT_ELEMENT_COUNT, count);
	if (from === 0) {
		for (let i = 0; i < count; i++) store64(elements + i * 8, holeValue());
	} else {
		copyFew(elements, from, count * 8);
	}
	return pack(TAG_OBJECT, object);
}

/**
 * @param {i32} flags what a function may do
 * @returns {i64} the shape it starts with
 */
function functionShape(flags) {
	if ((flags & (IS_GENERATOR | IS_ASYNC)) !== 0) {
		const shape = intrinsic(
			(flags & IS_GENERATOR) === 0
				? ASYNC_SHAPE
				: (flags & IS_ASYNC) === 0
					? GENERATOR_SHAPE
					: ASYNC_GENERATOR_SHAPE
		);
		// Before the library made them, a plain function's.
		return shape === undefinedValue() ? intrinsic(FUNCTION_SHAPE) : shape;
	}
	return intrinsic(
		(flags & IS_CONSTRUCTOR) === 0
			? FUNCTION_SHAPE
			: (flags & IS_CLASS) === 0
				? CONSTRUCTOR_SHAPE
				: CLASS_SHAPE
	);
}

/**
 * @param {i64} prototype the prototype of some functions
 * @param {boolean} hasPrototype whether each has a `prototype` of its own
 * @returns {i64} the shape they start with
 */
function coroutineShape(prototype, hasPrototype) {
	const length = shapeWith(
		rootShape(prototype),
		intrinsic(KEY_LENGTH),
		CONFIGURABLE
	);
	const name = shapeWith(length, intrinsic(KEY_NAME), CONFIGURABLE);
	return pack(
		TAG_INTERNAL,
		hasPrototype ? shapeWith(name, intrinsic(KEY_PROTOTYPE), WRITABLE) : name
	);
}

/**
 * A function of the program. A constructor has a `prototype`, made once read.
 * @param {i32} index its place in the table of functions
 * @param {i32} scope the variables it closes over, `0` for none
 * @param {i64} name its name
 * @param {i32} length how many parameters it counts
 * @param {i32} flags what it may do, beside being called
 * @returns {i64} the function
 */
function newFunction(index, scope, name, length, flags) {
	const object = newObjectOf(low32(functionShape(flags)), CLASS_FUNCTION);
	addFlags(object, flags | IS_CALLABLE);
	store32(object + OBJECT_DATA, index);
	if (load32(IS_ABROAD) !== 0) {
		// Called from anywhere, it runs in the realm it was made in.
		store32(object + OBJECT_DATA, load32(CROSSING));
		store32(object + FUNCTION_INDEX, index);
		store32(object + FUNCTION_REALM, load32(INTRINSICS));
	}
	store32(object + OBJECT_DATA + 4, scope);
	store64(object + OBJECT_EXTRA, undefinedValue());
	const slots = object + OBJECT_SIZE;
	store64(slots, fromInt(length));
	store64(slots + 8, name);
	// The object `materialize` puts here, once something looks.
	store64(slots + 16, pack(TAG_EMPTY, 4));
	return pack(TAG_OBJECT, object);
}

/**
 * @param {i64} value a function
 * @returns {i64} the `prototype` it is given once something reads it
 */
function materialize(value) {
	const flags = flagsOf(low32(value));
	const isGenerator = (flags & IS_GENERATOR) !== 0;
	const parent = !isGenerator
		? OBJECT_PROTOTYPE
		: (flags & IS_ASYNC) === 0
			? GENERATOR_PROTOTYPE
			: ASYNC_GENERATOR_PROTOTYPE;
	const prototype = newObject(
		load64(homeOf(low32(value)) + parent * 8),
		CLASS_OBJECT
	);
	if (!isGenerator) {
		addProperty(
			low32(prototype),
			intrinsic(KEY_CONSTRUCTOR),
			WRITABLE | CONFIGURABLE,
			value
		);
	}
	touch(low32(value));
	store64(load32(low32(value) + OBJECT_SLOTS) + 16, prototype);
	return prototype;
}

/**
 * Ends every cached lookup through a prototype.
 * @returns {void}
 */
function changeEpoch() {
	store32(EPOCH, load32(EPOCH) + 1);
}

/**
 * @param {i32} shape a shape
 * @param {i64} key a key
 * @returns {i32} the property's place among the shape's, `-1` for none
 */
function findEntry(shape, key) {
	const table = load32(shape + SHAPE_TABLE);
	const entries = load32(table + TABLE_ENTRIES);
	let index = load32(
		load32(table + TABLE_BUCKETS) +
			(hashOf(key) & (load32(table + TABLE_CAPACITY) - 1)) * 4
	);
	while (index !== -1) {
		const entry = entries + index * ENTRY_SIZE;
		if (load64(entry) === key) {
			return index < load32(shape + SHAPE_COUNT) ? index : -1;
		}
		index = load32(entry + 12);
	}
	return -1;
}

/**
 * @param {i32} shape a shape
 * @param {i32} index a property's place
 * @returns {i32} where its entry is
 */
function entryAt(shape, index) {
	return (
		load32(load32(shape + SHAPE_TABLE) + TABLE_ENTRIES) + index * ENTRY_SIZE
	);
}

/**
 * Gives an object a shape of its own, to change in place, which no cache names.
 * @param {i32} object an object
 * @returns {i32} its shape
 */
function ownShape(object) {
	const shape = load32(object + OBJECT_SHAPE);
	if ((flagsOf(shape) & IS_DICTIONARY) !== 0) {
		if ((flagsOf(shape) & IS_CACHED) === 0) return shape;
		const next = newShape(
			load32(shape + SHAPE_PROTOTYPE),
			load32(shape + SHAPE_TABLE),
			load32(shape + SHAPE_COUNT)
		);
		store32(next + SHAPE_DELETED, load32(shape + SHAPE_DELETED));
		addFlags(next, IS_DICTIONARY);
		touch(object);
		store32(object + OBJECT_SHAPE, next);
		return next;
	}
	const count = load32(shape + SHAPE_COUNT);
	let capacity = 4;
	while (capacity < count + 1) capacity *= 2;
	const own = newShape(
		load32(shape + SHAPE_PROTOTYPE),
		copyTable(load32(shape + SHAPE_TABLE), count, capacity),
		count
	);
	addFlags(own, IS_DICTIONARY);
	touch(object);
	store32(object + OBJECT_SHAPE, own);
	return own;
}

/**
 * @param {i32} shape a shape
 * @param {i64} key a key it does not have
 * @param {i32} flags the property's attributes
 * @returns {i32} the shape with that property too
 */
function shapeWith(shape, key, flags) {
	const count = load32(shape + SHAPE_COUNT);
	let child = load32(shape + SHAPE_CHILD);
	while (child !== 0) {
		const entry = entryAt(child, count);
		if (load64(entry) === key && load32(entry + 8) === flags) return child;
		child = load32(child + SHAPE_SIBLING);
	}
	let table = load32(shape + SHAPE_TABLE);
	const capacity = load32(table + TABLE_CAPACITY);
	if (count === capacity) {
		table = copyTable(table, count, capacity * 2);
	} else if (load32(table + TABLE_USED) !== count) {
		table = copyTable(table, count, capacity);
	}
	appendEntry(table, key, flags);
	const made = newShape(load32(shape + SHAPE_PROTOTYPE), table, count + 1);
	store32(made + SHAPE_SIBLING, load32(shape + SHAPE_CHILD));
	store32(shape + SHAPE_CHILD, made);
	return made;
}

/**
 * @param {i32} object an object
 * @param {i32} index a new slot
 * @returns {void}
 */
function reserveSlot(object, index) {
	const capacity = load32(object + OBJECT_SLOT_CAPACITY);
	if (index < capacity) return;
	const grown = capacity < 2 ? 4 : capacity * 2;
	const slots = newBlock(grown * 8);
	const old = load32(object + OBJECT_SLOTS);
	copyFew(slots, old, index * 8);
	if (old !== object + OBJECT_SIZE) release(old);
	store32(object + OBJECT_SLOTS, slots);
	store32(object + OBJECT_SLOT_CAPACITY, grown);
}

/**
 * Adds a property an object does not have, in its shape and slots.
 * @param {i32} object the object
 * @param {i64} key the property's key
 * @param {i32} flags its attributes
 * @param {i64} value its value, or its accessors
 * @returns {void}
 */
function addProperty(object, key, flags, value) {
	touch(object);
	let shape = load32(object + OBJECT_SHAPE);
	const count = load32(shape + SHAPE_COUNT);
	if (
		// A strict class has the fields it has, and one object adds them.
		(count >= SHAPE_LIMIT && (flags & FIELD) === 0) ||
		isNumber(key) ||
		(flagsOf(shape) & IS_DICTIONARY) !== 0
	) {
		// One more ends nothing a cache knows, unless the slots move.
		if (
			(flagsOf(shape) & IS_DICTIONARY) === 0 ||
			count >= load32(object + OBJECT_SLOT_CAPACITY)
		) {
			shape = ownShape(object);
		}
		const table = load32(shape + SHAPE_TABLE);
		const capacity = load32(table + TABLE_CAPACITY);
		if (count === capacity) {
			const grown = copyTable(table, count, capacity * 2);
			touch(shape);
			store32(shape + SHAPE_TABLE, grown);
			appendEntry(grown, key, flags);
		} else {
			appendEntry(table, key, flags);
		}
		reserveSlot(object, count);
		store64(load32(object + OBJECT_SLOTS) + count * 8, value);
		store32(shape + SHAPE_COUNT, count + 1);
	} else {
		const grown = shapeWith(shape, key, flags);
		reserveSlot(object, count);
		store64(load32(object + OBJECT_SLOTS) + count * 8, value);
		store32(object + OBJECT_SHAPE, grown);
	}
	if ((flagsOf(object) & IS_PROTOTYPE) !== 0) changeEpoch();
}

/**
 * @param {i32} object an object
 * @param {i32} index a property's place
 * @returns {void}
 */
function removeProperty(object, index) {
	const shape = ownShape(object);
	const table = load32(shape + SHAPE_TABLE);
	const entries = load32(table + TABLE_ENTRIES);
	const entry = entries + index * ENTRY_SIZE;
	let link =
		load32(table + TABLE_BUCKETS) +
		(hashOf(load64(entry)) & (load32(table + TABLE_CAPACITY) - 1)) * 4;
	while (load32(link) !== index) {
		link = entries + load32(link) * ENTRY_SIZE + 12;
	}
	store32(link, load32(entry + 12));
	store64(entry, holeValue());
	const slots = load32(object + OBJECT_SLOTS);
	store64(slots + index * 8, holeValue());
	const deleted = load32(shape + SHAPE_DELETED) + 1;
	store32(shape + SHAPE_DELETED, deleted);
	const count = load32(shape + SHAPE_COUNT);
	if (deleted > 16 && deleted > count >> 1) {
		const kept = newTable(load32(table + TABLE_CAPACITY));
		let used = 0;
		for (let i = 0; i < count; i++) {
			const old = entries + i * ENTRY_SIZE;
			const key = load64(old);
			if (key === holeValue()) continue;
			appendEntry(kept, key, load32(old + 8));
			store64(slots + used * 8, load64(slots + i * 8));
			used++;
		}
		touch(shape);
		store32(shape + SHAPE_TABLE, kept);
		store32(shape + SHAPE_COUNT, used);
		store32(shape + SHAPE_DELETED, 0);
	}
	if ((flagsOf(object) & IS_PROTOTYPE) !== 0) changeEpoch();
}

/**
 * Moves an object's elements into its properties, where each has attributes.
 * @param {i32} object an object
 * @returns {void}
 */
function slowElements(object) {
	if ((flagsOf(object) & SLOW_ELEMENTS) !== 0) return;
	addFlags(object, SLOW_ELEMENTS);
	const elements = load32(object + OBJECT_ELEMENTS);
	const count = load32(object + OBJECT_ELEMENT_COUNT);
	store32(object + OBJECT_ELEMENTS, 0);
	store32(object + OBJECT_ELEMENT_COUNT, 0);
	store32(object + OBJECT_ELEMENT_CAPACITY, 0);
	for (let i = 0; i < count; i++) {
		const value = load64(elements + i * 8);
		if (value !== holeValue()) addProperty(object, fromInt(i), PLAIN, value);
	}
	if (elements !== 0 && elements !== object + OBJECT_SIZE) release(elements);
}

/**
 * @param {i32} object an object whose elements are a vector
 * @param {i32} count how many it must hold
 * @returns {void}
 */
function reserveElements(object, count) {
	const capacity = load32(object + OBJECT_ELEMENT_CAPACITY);
	if (count <= capacity) return;
	let grown = capacity + (capacity >> 1) + 4;
	if (grown < count) grown = count;
	const elements = grown > MOST_ELEMENTS ? 0 : allocate(grown * 8);
	if (elements === 0) {
		fail(FAIL_ARRAY_LENGTH, undefinedValue(), undefinedValue());
	}
	countBytes(grown * 8);
	const old = load32(object + OBJECT_ELEMENTS);
	if (old !== 0) {
		copyFew(elements, old, load32(object + OBJECT_ELEMENT_COUNT) * 8);
		if (old !== object + OBJECT_SIZE) release(old);
	}
	store32(object + OBJECT_ELEMENTS, elements);
	store32(object + OBJECT_ELEMENT_CAPACITY, grown);
}

/**
 * @param {i32} object an array
 * @returns {f64} its length
 */
function arrayLength(object) {
	return numberOf(load64(object + OBJECT_DATA));
}

/**
 * Adds an element an object does not have.
 * @param {i32} object the object
 * @param {i64} key an array index
 * @param {i32} flags its attributes
 * @param {i64} value its value, or its accessors
 * @returns {void}
 */
function addElement(object, key, flags, value) {
	const index = numberOf(key);
	const count = load32(object + OBJECT_ELEMENT_COUNT);
	if (
		(flagsOf(object) & SLOW_ELEMENTS) === 0 &&
		flags === PLAIN &&
		index < count + 1024 &&
		index < 134217728
	) {
		const at = index | 0;
		reserveElements(object, at + 1);
		const elements = load32(object + OBJECT_ELEMENTS);
		for (let i = count; i < at; i++) store64(elements + i * 8, holeValue());
		touch(object);
		store64(elements + at * 8, value);
		if (at >= count) store32(object + OBJECT_ELEMENT_COUNT, at + 1);
		if ((flagsOf(object) & IS_PROTOTYPE) !== 0) changeEpoch();
	} else {
		slowElements(object);
		addProperty(object, key, flags, value);
	}
	if (
		load32(object + OBJECT_CLASS) === CLASS_ARRAY &&
		index >= arrayLength(object)
	) {
		store64(object + OBJECT_DATA, fromNumber(index + 1));
	}
}

/**
 * @returns {i64} the value or accessors `getOwn` found
 */
function foundValue() {
	const held = load64(load32(SCRATCH));
	// A field that does not cross is there all the same, until its value is asked for.
	if (held === pack(TAG_EMPTY, UNREADABLE)) {
		failField(load32(load32(SCRATCH) + 16));
	}
	return held;
}

/**
 * @returns {i32} the attributes of what `getOwn` found
 */
function foundFlags() {
	return load32(load32(SCRATCH) + 8);
}

/**
 * @returns {i32} where what `getOwn` found is kept, `0` when it is computed
 */
function foundPlace() {
	return load32(load32(SCRATCH) + 12);
}

/**
 * @param {i64} value a property's value, or its accessors
 * @param {i32} flags its attributes
 * @param {i32} place where it is kept, `0` when it is computed
 * @returns {boolean} true
 */
function found(value, flags, place) {
	const scratch = load32(SCRATCH);
	store64(scratch, value);
	store32(scratch + 8, flags);
	store32(scratch + 12, place);
	return true;
}

/**
 * `[[GetOwnProperty]]`, whose answer `foundValue` and `foundFlags` read.
 * @param {i64} value an object
 * @param {i64} key a key
 * @returns {boolean} whether it has that property itself
 */
function getOwn(value, key) {
	const object = low32(value);
	const flags = flagsOf(object);
	if ((flags & IS_EXOTIC) !== 0) {
		if ((flags & HAS_HOOKS) !== 0) return getOwnHooked(value, key);
		const index = indexOfKey(key);
		if (index === index) return getOwnElement(value, index);
	}
	const kind = load32(object + OBJECT_CLASS);
	if (isNumber(key)) {
		if ((flags & SLOW_ELEMENTS) === 0) {
			const index = numberOf(key);
			if (index < load32(object + OBJECT_ELEMENT_COUNT)) {
				const at = load32(object + OBJECT_ELEMENTS) + (index | 0) * 8;
				if (load64(at) !== holeValue()) {
					const place = kind === CLASS_ARGUMENTS ? mappedPlace(object, at) : at;
					return found(load64(place), PLAIN, place);
				}
			}
			if (kind !== CLASS_STRING) return false;
		}
		if (kind === CLASS_STRING) {
			const text = load64(object + OBJECT_DATA);
			const index = numberOf(key);
			if (index < lengthOf(text)) {
				return found(unitOf(text, index | 0), ENUMERABLE, 0);
			}
		}
	} else if (key === intrinsic(KEY_LENGTH)) {
		if (kind === CLASS_ARRAY) {
			return found(
				load64(object + OBJECT_DATA),
				(flags & LENGTH_READONLY) === 0 ? WRITABLE : 0,
				0
			);
		}
		if (kind === CLASS_STRING) {
			return found(fromInt(lengthOf(load64(object + OBJECT_DATA))), 0, 0);
		}
	}
	const shape = load32(object + OBJECT_SHAPE);
	const index = findEntry(shape, key);
	if (index === -1) return false;
	let place = load32(object + OBJECT_SLOTS) + index * 8;
	if ((flags & IS_INSTANCE) !== 0 && isField(value, key)) {
		store32(load32(SCRATCH) + 16, numberOf(load64(place)) | 0);
		return found(readField(value, load64(place)), PLAIN, 0);
	}
	if (kind === CLASS_ARGUMENTS) place = mappedPlace(object, place);
	let held = load64(place);
	if (held === pack(TAG_EMPTY, 4)) held = materialize(value);
	return found(held, load32(entryAt(shape, index) + 8), place);
}

/**
 * @param {i64} value an object
 * @param {i64} key a key
 * @returns {boolean} whether that is a field of the instance it is a handle of
 */
function isField(value, key) {
	const object = low32(value);
	if ((flagsOf(object) & IS_INSTANCE) === 0) return false;
	const shape = load32(object + OBJECT_SHAPE);
	const index = findEntry(shape, key);
	return index !== -1 && (load32(entryAt(shape, index) + 8) & FIELD) !== 0;
}

/**
 * @param {i64} value a handle
 * @param {i64} key the name of a field of its instance
 * @returns {i64} the field's number, as its slot holds it
 */
function fieldAt(value, key) {
	const object = low32(value);
	const index = findEntry(load32(object + OBJECT_SHAPE), key);
	return load64(load32(object + OBJECT_SLOTS) + index * 8);
}

/**
 * @param {i64} view a typed array
 * @param {f64} index a number
 * @returns {boolean} whether it has that element, found as `getOwn` does
 */
function getOwnElement(view, index) {
	const held = viewAt(view, index);
	if (held === undefinedValue()) return false;
	return found(held, isImmutable(dataOf(view)) ? ENUMERABLE : PLAIN, 0);
}

/**
 * Makes an element of a function's `arguments` one with its parameter.
 * @param {i64} value the `arguments`, just made
 * @param {i32} index the parameter's place
 * @param {i64} scope the scope that holds it
 * @param {i32} slot its slot there
 * @returns {void}
 */
function mapArgument(value, index, scope, slot) {
	const object = low32(value);
	if (index >= load32(object + OBJECT_ELEMENT_COUNT)) return;
	touch(object);
	store64(object + OBJECT_EXTRA, scope);
	store64(
		load32(object + OBJECT_ELEMENTS) + index * 8,
		pack(TAG_EMPTY, MAPPED + slot)
	);
}

/**
 * @param {i32} object a function's `arguments`
 * @param {i32} place where one of its properties is
 * @returns {i32} where its value is: there, or where the parameter it is one with is
 */
function mappedPlace(object, place) {
	const held = load64(place);
	if (tagOf(held) !== TAG_EMPTY || low32(held) < MAPPED) return place;
	return (
		low32(load64(object + OBJECT_EXTRA)) +
		SCOPE_SLOTS +
		(low32(held) - MAPPED) * 8
	);
}

/**
 * `touch` before a write to where `getOwn` or `elementPlace` found a property.
 * @param {i32} object the object that has it
 * @returns {void}
 */
function touchPlace(object) {
	touch(object);
	const extra = load64(object + OBJECT_EXTRA);
	// It may be one with a parameter: see `mapArgument`.
	if (
		load32(object + OBJECT_CLASS) === CLASS_ARGUMENTS &&
		tagOf(extra) === TAG_INTERNAL
	) {
		touch(low32(extra));
	}
}

/**
 * @param {i64} text a string
 * @param {i32} index a place in it
 * @returns {i64} the unit there, as a string
 */
function unitOf(text, index) {
	return fromUnit(stringCharCodeAt(textOf(text), index));
}

/**
 * @param {i64} value an object whose own properties `library/` answers for
 * @param {i64} key a key
 * @returns {boolean} whether it has that property itself
 */
function getOwnHooked(value, key) {
	const flags = callHook(
		HOOK_GET_OWN,
		2,
		value,
		keyValue(key),
		undefinedValue(),
		undefinedValue()
	);
	// It has called `setFound` when it returns the attributes.
	if (!isNumber(flags)) return false;
	store32(load32(SCRATCH) + 8, numberOf(flags) | 0);
	store32(load32(SCRATCH) + 12, 0);
	return true;
}

/**
 * @param {i64} value the value a hook found for `getOwn`
 * @returns {void}
 */
function setFound(value) {
	store64(load32(SCRATCH), value);
}

/**
 * @param {i64} getter a function or `undefined`
 * @param {i64} setter another
 * @returns {i64} an accessor property's accessors, as its slot holds them
 */
function newAccessor(getter, setter) {
	const cell = newCell(KIND_ACCESSOR, ACCESSOR_SIZE);
	store64(cell + ACCESSOR_GETTER, getter);
	store64(cell + ACCESSOR_SETTER, setter);
	return pack(TAG_INTERNAL, cell);
}

/**
 * @param {i64} accessor an accessor property's accessors
 * @returns {i64} its getter
 */
function getterOf(accessor) {
	return load64(low32(accessor) + ACCESSOR_GETTER);
}

/**
 * @param {i64} accessor an accessor property's accessors
 * @returns {i64} its setter
 */
function setterOf(accessor) {
	return load64(low32(accessor) + ACCESSOR_SETTER);
}

/**
 * @param {i64} key a key
 * @returns {i64} it as the program sees it, an array index as a string
 */
function keyValue(key) {
	return isNumber(key) ? textOfNumber(numberOf(key)) : key;
}

/**
 * @param {i64} value a primitive value
 * @returns {i64} the key it names, itself when it is an array index
 */
function toKey(value) {
	if (isNumber(value)) {
		const number = numberOf(value);
		if (number >= 0 && number < 4294967295 && Math.floor(number) === number) {
			// `-0` names `"0"`.
			return fromNumber(number + 0);
		}
		return intern(textOfNumber(number));
	}
	if (isSymbol(value)) return value;
	const atom = intern(value);
	const index = load32(low32(atom) + STRING_INDEX);
	return index === -1 ? atom : fromNumber(index >>> 0);
}

/**
 * @param {i64} value an object
 * @returns {i64} its prototype, an object or `null`
 */
function getPrototype(value) {
	const object = low32(value);
	if ((flagsOf(object) & HAS_HOOKS) !== 0) {
		return callHook(
			HOOK_GET_PROTOTYPE,
			1,
			value,
			undefinedValue(),
			undefinedValue(),
			undefinedValue()
		);
	}
	const prototype = load32(load32(object + OBJECT_SHAPE) + SHAPE_PROTOTYPE);
	return prototype === 0 ? nullValue() : pack(TAG_OBJECT, prototype);
}

/**
 * `getPrototype` for a walk up to the last one, which a proxy can make endless.
 * @param {i64} value an object
 * @param {i32} steps how many the walk has taken
 * @returns {i64} its prototype, an object or `null`
 */
function getPrototypeAt(value, steps) {
	if (steps > MOST_PROTOTYPES) failStack();
	return getPrototype(value);
}

/**
 * @param {i64} value an object
 * @param {i64} prototype an object or `null`
 * @returns {boolean} whether it is its prototype now
 */
function setPrototype(value, prototype) {
	const object = low32(value);
	if ((flagsOf(object) & HAS_HOOKS) !== 0) {
		return isTrue(
			callHook(
				HOOK_SET_PROTOTYPE,
				2,
				value,
				prototype,
				undefinedValue(),
				undefinedValue()
			)
		);
	}
	if (getPrototype(value) === prototype) return true;
	if (
		(flagsOf(object) & NOT_EXTENSIBLE) !== 0 ||
		value === intrinsic(OBJECT_PROTOTYPE)
	) {
		return false;
	}
	let above = prototype;
	while (isObject(above)) {
		if (above === value) return false;
		// What a proxy answers may change, so the search ends there.
		if ((flagsOf(low32(above)) & HAS_HOOKS) !== 0) break;
		above = getPrototype(above);
	}
	const old = load32(object + OBJECT_SHAPE);
	let shape = rootShape(prototype);
	if ((flagsOf(old) & IS_DICTIONARY) !== 0) {
		shape = old;
		touch(old);
		store32(old + SHAPE_PROTOTYPE, isObject(prototype) ? low32(prototype) : 0);
	} else {
		const count = load32(old + SHAPE_COUNT);
		for (let i = 0; i < count; i++) {
			const entry = entryAt(old, i);
			shape = shapeWith(shape, load64(entry), load32(entry + 8));
		}
	}
	store32(object + OBJECT_SHAPE, shape);
	if ((flagsOf(object) & IS_PROTOTYPE) !== 0) changeEpoch();
	return true;
}

/**
 * @param {i64} value what a hook returned
 * @returns {boolean} whether it is `true`
 */
function isTrue(value) {
	return value === pack(TAG_BOOLEAN, 1);
}

/**
 * @param {i64} value an object
 * @returns {boolean} whether it can gain properties
 */
function isExtensible(value) {
	const flags = flagsOf(low32(value));
	if ((flags & HAS_HOOKS) === 0) return (flags & NOT_EXTENSIBLE) === 0;
	return isTrue(
		callHook(
			HOOK_IS_EXTENSIBLE,
			1,
			value,
			undefinedValue(),
			undefinedValue(),
			undefinedValue()
		)
	);
}

/**
 * @param {i64} value an object
 * @returns {boolean} whether it can no longer gain properties
 */
function preventExtensions(value) {
	const object = low32(value);
	if ((flagsOf(object) & HAS_HOOKS) !== 0) {
		return isTrue(
			callHook(
				HOOK_PREVENT_EXTENSIONS,
				1,
				value,
				undefinedValue(),
				undefinedValue(),
				undefinedValue()
			)
		);
	}
	// Elements that come and go with a buffer's length would break the promise.
	if ((flagsOf(object) & IS_VIEW) !== 0 && !hasFixedLength(value)) return false;
	addFlags(object, NOT_EXTENSIBLE);
	// So that no cached write adds to it, and no element is written past its end.
	ownShape(object);
	slowElements(object);
	return true;
}

/**
 * @param {i64} value what a property is read of
 * @param {i64} key a key
 * @returns {i64} the object whose properties it has: itself, or a primitive's prototype
 */
function holderOf(value, key) {
	const tag = tagOf(value);
	if (tag === TAG_OBJECT) return value;
	if (tag === TAG_STRING) return intrinsic(STRING_PROTOTYPE);
	if (isNumber(value)) return intrinsic(NUMBER_PROTOTYPE);
	if (tag === TAG_BOOLEAN) return intrinsic(BOOLEAN_PROTOTYPE);
	if (tag === TAG_SYMBOL) return intrinsic(SYMBOL_PROTOTYPE);
	if (tag === TAG_BIGINT) return intrinsic(BIGINT_PROTOTYPE);
	fail(FAIL_GET_OF_NULLISH, value, keyValue(key));
	return value;
}

/**
 * @param {i64} value an object
 * @param {i64} key a key
 * @param {i64} receiver what a getter is called on
 * @returns {i64} the property's value, `undefined` for none
 */
function getFrom(value, key, receiver) {
	let holder = value;
	while (isObject(holder)) {
		const flags = flagsOf(low32(holder));
		if ((flags & IS_VIEW) !== 0) {
			const index = indexOfKey(key);
			if (index === index) return viewAt(holder, index);
		}
		if ((flags & HAS_HOOKS) !== 0) {
			return callHook(
				HOOK_GET,
				3,
				holder,
				keyValue(key),
				receiver,
				undefinedValue()
			);
		}
		if (getOwn(holder, key)) {
			const held = foundValue();
			if ((foundFlags() & ACCESSOR) === 0) return held;
			return callGetter(getterOf(held), receiver);
		}
		holder = getPrototype(holder);
	}
	return undefinedValue();
}

/**
 * @param {i64} value any value
 * @param {i64} key a key
 * @returns {i64} its property's value
 */
function get(value, key) {
	if (isString(value)) {
		if (isNumber(key)) {
			const index = numberOf(key);
			if (index < lengthOf(value)) return unitOf(value, index | 0);
		} else if (key === intrinsic(KEY_LENGTH)) {
			return fromInt(lengthOf(value));
		}
	}
	return getFrom(holderOf(value, key), key, value);
}

/**
 * @param {i32} shape a shape, or what stands for a string's
 * @param {i64} key an atom
 * @returns {i32} the place that remembers where the property was found
 */
function lookupAt(shape, key) {
	const mixed = Math.imul(
		shape ^ Math.imul(low32(key), 0x297a2d39),
		0x2c1b3c6d
	);
	return load32(LOOKUPS) + (mixed >>> 22) * 16;
}

/**
 * @param {i32} known a place that remembers something else
 * @returns {i32} the one that remembers what was in it before
 */
function lookupBeside(known) {
	const start = load32(LOOKUPS);
	return start + ((known - start) ^ 16);
}

/**
 * `get` of a name, remembered by the shape it was read of. A cache of the
 * place in the program keeps the shape of an object with the property itself
 * and the slot's offset, then the shape of one whose prototype has it, the
 * epoch and where the value is.
 * @param {i64} value any value
 * @param {i64} key an atom
 * @param {i32} cache the place's cache, `0` for none
 * @returns {i64} its property's value
 */
function getCached(value, key, cache) {
	return getSeen(value, key, value, cache);
}

/**
 * `getCached`, for a getter called on another value than what is read.
 * @param {i64} value any value
 * @param {i64} key an atom
 * @param {i64} receiver what a getter is called on
 * @param {i32} cache the place's cache, `0` for none
 * @returns {i64} its property's value
 */
function getSeen(value, key, receiver, cache) {
	const tag = tagOf(value);
	// A string's methods are looked up as if its shape were its realm's.
	const shape =
		tag === TAG_OBJECT
			? load32(low32(value) + OBJECT_SHAPE)
			: tag === TAG_STRING
				? load32(INTRINSICS) + 1
				: 0;
	if (shape === 0) return getFrom(holderOf(value, key), key, receiver);
	let known = lookupAt(shape, key);
	if (load32(known) !== shape || load32(known + 4) !== low32(key)) {
		known = lookupBeside(known);
	}
	if (load32(known) === shape && load32(known + 4) === low32(key)) {
		const epoch = load32(known + 8);
		const at = load32(known + 12);
		if (epoch === 0) {
			const place = load32(low32(value) + OBJECT_SLOTS) + at;
			if (cache !== 0) {
				store32(cache, shape);
				store32(cache + 4, at);
				if ((flagsOf(shape) & IS_DICTIONARY) !== 0) {
					// One object alone has the shape, so a method is where this one's is.
					store32(cache + 8, shape);
					store32(cache + 12, load32(EPOCH));
					store32(cache + 16, place);
				}
			}
			return load64(place);
		}
		if (epoch === load32(EPOCH)) {
			if (cache !== 0) {
				store32(cache + 8, shape);
				store32(cache + 12, epoch);
				store32(cache + 16, at);
			}
			return load64(at);
		}
	}
	return findCached(value, key, receiver, shape, cache);
}

/**
 * `getCached` of a method that is likely a function of the program, noted past
 * the cache when it is and the cache finds it, and in `LIKELY_METHOD`.
 * @param {i64} value any value
 * @param {i64} key an atom
 * @param {i32} place the place in the table of that function
 * @param {i32} cache the place's cache, with 8 bytes past it for the method
 * @returns {i64} the property's value
 */
function findMethod(value, key, place, cache) {
	const method = getCached(value, key, cache);
	const isIt =
		isObject(method) &&
		(flagsOf(low32(method)) & IS_CALLABLE) !== 0 &&
		load32(low32(method) + OBJECT_DATA) === place;
	store64(LIKELY_METHOD, isIt ? method : holeValue());
	// Only one found where the cache looks is compared with what is noted there.
	if (
		load32(cache + 8) !== 0 &&
		load32(cache + 12) === load32(EPOCH) &&
		load64(load32(cache + 16)) === method
	) {
		store64(cache + 24, isIt ? method : holeValue());
		// Another function may take its place in memory: see `emptyCell`.
		if (isIt) addFlags(low32(method), IS_NOTED);
	}
	return method;
}

/**
 * Finds the getter that reading a name calls, and remembers it by the shape
 * when a prototype has it.
 * @param {i64} value any value
 * @param {i64} key an atom
 * @param {i32} place the place in the table of the function it should be
 * @param {i32} cache the place's cache
 * @returns {i64} the getter, `undefined` when it is another or there is none
 */
function findGetter(value, key, place, cache) {
	if (!isObject(value)) return undefinedValue();
	const shape = load32(low32(value) + OBJECT_SHAPE);
	let holder = value;
	while (isObject(holder)) {
		if ((flagsOf(low32(holder)) & (HAS_HOOKS | IS_EXOTIC)) !== 0) break;
		if (getOwn(holder, key)) {
			if ((foundFlags() & ACCESSOR) === 0) break;
			const getter = getterOf(foundValue());
			if (
				!isObject(getter) ||
				(flagsOf(low32(getter)) & IS_CALLABLE) === 0 ||
				load32(low32(getter) + OBJECT_DATA) !== place
			) {
				break;
			}
			const slot = foundPlace();
			if (
				holder !== value &&
				slot !== 0 &&
				(flagsOf(shape) & IS_DICTIONARY) === 0
			) {
				store32(cache + 8, shape);
				store32(cache + 12, load32(EPOCH));
				// The accessors may be exchanged there for others.
				store32(cache + 16, slot);
				store32(cache + 20, low32(getter));
			}
			return getter;
		}
		holder = getPrototype(holder);
	}
	return undefinedValue();
}

/**
 * Remembers where a property was found, with what one other place remembers.
 * @param {i32} shape the shape it was read of, or what stands for a string's
 * @param {i32} key its key
 * @param {i32} epoch the epoch, `0` for an object's own
 * @param {i32} at its slot's offset, or where it is
 * @returns {void}
 */
function rememberLookup(shape, key, epoch, at) {
	const first = lookupAt(shape, pack(TAG_STRING, key));
	if (load32(first) !== shape || load32(first + 4) !== key) {
		const second = lookupBeside(first);
		store64(second, load64(first));
		store64(second + 8, load64(first + 8));
	}
	store32(first, shape);
	store32(first + 4, key);
	store32(first + 8, epoch);
	store32(first + 12, at);
}

/**
 * @param {i64} getter an accessor property's getter
 * @param {i64} receiver what it is called on
 * @returns {i64} what it gives
 */
function callGetter(getter, receiver) {
	if (!isObject(getter)) return undefinedValue();
	const kind = classOf(receiver);
	if (
		(kind === CLASS_MAP && getter === intrinsic(MAP_SIZE)) ||
		(kind === CLASS_SET && getter === intrinsic(SET_SIZE))
	) {
		return fromInt(
			load32(low32(load64(low32(receiver) + OBJECT_DATA)) + COLLECTION_LIVE)
		);
	}
	const top = chargeStack(GETTER_CHARGE);
	const result = invoke(getter, receiver, undefinedValue(), 0, top);
	unprotect(top);
	return result;
}

/**
 * Finds a property and remembers where it was. A cache keeps the shape less
 * one of an object whose prototype has a getter of it.
 * @param {i64} value a string or an object
 * @param {i64} key an atom
 * @param {i64} receiver what a getter is called on
 * @param {i32} shape its shape, or what stands for a string's
 * @param {i32} cache the place's cache, `0` for none
 * @returns {i64} its property's value
 */
function findCached(value, key, receiver, shape, cache) {
	const isText = isString(value);
	const isLength = key === intrinsic(KEY_LENGTH);
	if (isText && isLength) return fromInt(lengthOf(value));
	if (
		cache !== 0 &&
		load32(cache + 8) === shape - 1 &&
		load32(cache + 12) === load32(EPOCH)
	) {
		return callGetter(getterOf(load64(load32(cache + 16))), receiver);
	}
	const start = holderOf(value, key);
	// A shape that changes in place cannot tell what it lacks.
	const isStable = isText || (flagsOf(shape) & IS_DICTIONARY) === 0;
	let holder = start;
	while (isObject(holder)) {
		const object = low32(holder);
		if ((flagsOf(object) & IS_EXOTIC) !== 0) {
			const index = indexOfKey(key);
			if ((flagsOf(object) & HAS_HOOKS) !== 0 || index === index) {
				return getFrom(holder, key, receiver);
			}
		}
		if (getOwn(holder, key)) {
			const place = foundPlace();
			if ((foundFlags() & ACCESSOR) !== 0) {
				const getter = getterOf(foundValue());
				if (cache !== 0 && place !== 0 && isStable && holder !== start) {
					store32(cache + 8, shape - 1);
					store32(cache + 12, load32(EPOCH));
					store32(cache + 16, place);
				}
				return callGetter(getter, receiver);
			}
			// A function's `prototype` is made once read, so no slot tells what it holds.
			const isOwn = !isText && holder === start;
			if (
				place !== 0 &&
				(isStable || isOwn) &&
				key !== intrinsic(KEY_PROTOTYPE)
			) {
				if (!isStable) addFlags(shape, IS_CACHED);
				rememberLookup(
					shape,
					low32(key),
					isOwn ? 0 : load32(EPOCH),
					isOwn ? place - load32(object + OBJECT_SLOTS) : place
				);
				if (isText) addFlags(object, IS_PROTOTYPE);
			}
			return foundValue();
		}
		if (isText) addFlags(object, IS_PROTOTYPE);
		holder = getPrototype(holder);
	}
	// An array's length is no property of its shape, nor a typed array's elements.
	const index = indexOfKey(key);
	if (isStable && !isLength && index !== index) {
		rememberLookup(
			shape,
			low32(key),
			load32(EPOCH),
			load32(INTRINSICS) + NOTHING * 8
		);
	}
	return undefinedValue();
}

/**
 * Reads a global variable. Its cache is that of a property of a prototype,
 * whose shape is the realm's table of intrinsics.
 * @param {i64} key its name
 * @param {i32} cache the place's cache
 * @returns {i64} its value, the hole for none
 */
function getGlobal(key, cache) {
	if (
		load32(cache + 8) === load32(INTRINSICS) &&
		load32(cache + 12) === load32(EPOCH)
	) {
		return load64(load32(cache + 16));
	}
	const global = intrinsic(GLOBAL_OBJECT);
	const lexicals = intrinsic(GLOBAL_LEXICALS);
	const isLexical = isObject(lexicals) && getOwn(lexicals, key);
	if (!isLexical) {
		if (!has(global, key)) return holeValue();
		if (!getOwn(global, key) || (foundFlags() & ACCESSOR) !== 0) {
			return getFrom(global, key, global);
		}
	} else if (foundValue() === holeValue()) {
		fail(FAIL_UNINITIALIZED, key, undefinedValue());
	}
	// What either gains or loses from now on ends the epoch.
	if (isObject(lexicals)) addFlags(low32(lexicals), IS_PROTOTYPE);
	addFlags(low32(global), IS_PROTOTYPE);
	if (foundPlace() !== 0) {
		store32(cache + 8, load32(INTRINSICS));
		store32(cache + 12, load32(EPOCH));
		store32(cache + 16, foundPlace());
	}
	return foundValue();
}

/**
 * @param {i64} value an object
 * @param {i64} key a key
 * @returns {boolean} whether it or a prototype has the property
 */
function has(value, key) {
	let holder = value;
	while (isObject(holder)) {
		const flags = flagsOf(low32(holder));
		if ((flags & IS_VIEW) !== 0) {
			const index = indexOfKey(key);
			if (index === index) return getOwnElement(holder, index);
		}
		if ((flags & HAS_HOOKS) !== 0) {
			return isTrue(
				callHook(
					HOOK_HAS,
					2,
					holder,
					keyValue(key),
					undefinedValue(),
					undefinedValue()
				)
			);
		}
		if (getOwn(holder, key)) return true;
		holder = getPrototype(holder);
	}
	return false;
}

/**
 * Cuts or lengthens an array.
 * @param {i32} object an array
 * @param {f64} length its new length
 * @returns {boolean} whether every element past it could go
 */
function setArrayLength(object, length) {
	const old = arrayLength(object);
	if (length === old) return true;
	if ((flagsOf(object) & LENGTH_READONLY) !== 0) return false;
	let kept = length;
	if (length < old) {
		if ((flagsOf(object) & SLOW_ELEMENTS) === 0) {
			if (length < load32(object + OBJECT_ELEMENT_COUNT)) {
				store32(object + OBJECT_ELEMENT_COUNT, length | 0);
			}
		} else {
			// From the end down, to the first that cannot go.
			const shape = load32(object + OBJECT_SHAPE);
			for (let i = 0; i < load32(shape + SHAPE_COUNT); i++) {
				const entry = entryAt(shape, i);
				const key = load64(entry);
				if (
					isNumber(key) &&
					numberOf(key) >= kept &&
					(load32(entry + 8) & CONFIGURABLE) === 0
				) {
					kept = numberOf(key) + 1;
				}
			}
			for (let i = load32(shape + SHAPE_COUNT) - 1; i >= 0; i--) {
				if (i >= load32(shape + SHAPE_COUNT)) continue;
				const key = load64(entryAt(shape, i));
				if (isNumber(key) && numberOf(key) >= kept) removeProperty(object, i);
			}
		}
	}
	store64(object + OBJECT_DATA, fromNumber(kept));
	return kept === length;
}

/**
 * @param {i64} value a value
 * @returns {f64} it as an array's length, which it must be
 */
function toArrayLength(value) {
	const length = numberOf(
		isNumber(value)
			? value
			: callHook(
					HOOK_ARRAY_LENGTH,
					1,
					value,
					undefinedValue(),
					undefinedValue(),
					undefinedValue()
				)
	);
	if (!(length >= 0 && length <= 4294967295 && Math.floor(length) === length)) {
		fail(FAIL_ARRAY_LENGTH, value, undefinedValue());
	}
	return length + 0;
}

/**
 * `[[DefineOwnProperty]]`.
 * @param {i64} value an object
 * @param {i64} key a key
 * @param {i32} given the descriptor's attributes, and which fields it has
 * @param {i64} first its value or getter
 * @param {i64} second its setter
 * @returns {boolean} whether it could be defined
 */
function define(value, key, given, first, second) {
	const object = low32(value);
	if ((flagsOf(object) & HAS_HOOKS) !== 0) {
		const top = protect(value);
		const pair =
			(given & (HAS_GETTER | HAS_SETTER)) === 0
				? first
				: newAccessor(first, second);
		const done = isTrue(
			callHook(HOOK_DEFINE, 4, value, keyValue(key), fromInt(given), pair)
		);
		unprotect(top);
		return done;
	}
	if ((flagsOf(object) & IS_VIEW) !== 0) {
		const index = indexOfKey(key);
		if (index === index) {
			if (!getOwnElement(value, index)) return false;
			if (!isImmutable(dataOf(value))) {
				return defineViewElement(value, index, given, first);
			}
		}
	}
	if (isField(value, key)) {
		// It can be written, and is nothing else than a plain property.
		if (((given >> 4) & 7 & ~given) !== 0 || given >= HAS_GETTER) {
			fail(FAIL_FIELD, keyValue(key), value);
		}
		if ((given & HAS_VALUE) !== 0) {
			writeField(value, fieldAt(value, key), first);
		}
		return true;
	}
	const isArray = load32(object + OBJECT_CLASS) === CLASS_ARRAY;
	if (isArray && key === intrinsic(KEY_LENGTH)) {
		return defineLength(value, given, first);
	}
	const isAccessor = (given & (HAS_GETTER | HAS_SETTER)) !== 0;
	if (!getOwn(value, key)) {
		if ((flagsOf(object) & NOT_EXTENSIBLE) !== 0) return false;
		const held = isAccessor
			? newAccessor(
					(given & HAS_GETTER) === 0 ? undefinedValue() : first,
					(given & HAS_SETTER) === 0 ? undefinedValue() : second
				)
			: (given & HAS_VALUE) === 0
				? undefinedValue()
				: first;
		const flags =
			(given & (isAccessor ? ENUMERABLE | CONFIGURABLE : PLAIN)) |
			(isAccessor ? ACCESSOR : 0);
		if (!isNumber(key)) {
			addProperty(object, key, flags, held);
			return true;
		}
		if (
			isArray &&
			(flagsOf(object) & LENGTH_READONLY) !== 0 &&
			numberOf(key) >= arrayLength(object)
		) {
			return false;
		}
		addElement(object, key, flags, held);
		return true;
	}
	const flags = foundFlags();
	const held = foundValue();
	const wasAccessor = (flags & ACCESSOR) !== 0;
	if ((flags & CONFIGURABLE) === 0) {
		if ((given & HAS_CONFIGURABLE) !== 0 && (given & CONFIGURABLE) !== 0) {
			return false;
		}
		if (
			(given & HAS_ENUMERABLE) !== 0 &&
			(given & ENUMERABLE) !== (flags & ENUMERABLE)
		) {
			return false;
		}
		if (isAccessor || (given & (HAS_VALUE | HAS_WRITABLE)) !== 0) {
			if (isAccessor !== wasAccessor) return false;
			if (wasAccessor) {
				if ((given & HAS_GETTER) !== 0 && first !== getterOf(held)) {
					return false;
				}
				if ((given & HAS_SETTER) !== 0 && second !== setterOf(held)) {
					return false;
				}
			} else if ((flags & WRITABLE) === 0) {
				if ((given & HAS_WRITABLE) !== 0 && (given & WRITABLE) !== 0) {
					return false;
				}
				if ((given & HAS_VALUE) !== 0 && !sameValue(first, held)) return false;
			}
		}
	}
	const place = foundPlace();
	if (place === 0) return true;
	let next = flags;
	if ((given & HAS_ENUMERABLE) !== 0) {
		next = (next & ~ENUMERABLE) | (given & ENUMERABLE);
	}
	if ((given & HAS_CONFIGURABLE) !== 0) {
		next = (next & ~CONFIGURABLE) | (given & CONFIGURABLE);
	}
	let kept = held;
	if (isAccessor) {
		next = (next & ~WRITABLE) | ACCESSOR;
		kept = newAccessor(
			(given & HAS_GETTER) !== 0
				? first
				: wasAccessor
					? getterOf(held)
					: undefinedValue(),
			(given & HAS_SETTER) !== 0
				? second
				: wasAccessor
					? setterOf(held)
					: undefinedValue()
		);
	} else if ((given & (HAS_VALUE | HAS_WRITABLE)) !== 0) {
		if (wasAccessor) {
			next &= ~ACCESSOR;
			kept = undefinedValue();
		}
		if ((given & HAS_VALUE) !== 0) kept = first;
		if ((given & HAS_WRITABLE) !== 0) {
			next = (next & ~WRITABLE) | (given & WRITABLE);
		}
	}
	touchPlace(object);
	if (next === flags) {
		store64(place, kept);
		// A cache may name the getter it had, gone from here on.
		if (isAccessor && (flagsOf(object) & IS_PROTOTYPE) !== 0) changeEpoch();
		return true;
	}
	if (isNumber(key)) slowElements(object);
	const shape = ownShape(object);
	const index = findEntry(shape, key);
	store32(entryAt(shape, index) + 8, next);
	const at = load32(object + OBJECT_SLOTS) + index * 8;
	const mapped =
		load32(object + OBJECT_CLASS) === CLASS_ARGUMENTS
			? mappedPlace(object, at)
			: at;
	if (mapped !== at && !isAccessor) store64(mapped, kept);
	// An element that cannot be written is no longer one with its parameter.
	if (mapped === at || (next & WRITABLE) === 0) store64(at, kept);
	if ((flagsOf(object) & IS_PROTOTYPE) !== 0) changeEpoch();
	return true;
}

/**
 * @param {i64} view a typed array whose buffer may be written
 * @param {f64} index the index of an element it has
 * @param {i32} given a descriptor's attributes, and which fields it has
 * @param {i64} held its value
 * @returns {boolean} whether the element could be defined so
 */
function defineViewElement(view, index, given, held) {
	const has = given >> 4;
	if (
		(given & (HAS_GETTER | HAS_SETTER)) !== 0 ||
		(has & (given ^ PLAIN) & PLAIN) !== 0
	) {
		return false;
	}
	return (given & HAS_VALUE) === 0 || setViewAt(view, index, held);
}

/**
 * `ArraySetLength`.
 * @param {i64} value an array
 * @param {i32} given a descriptor's attributes, and which fields it has
 * @param {i64} held its value
 * @returns {boolean} whether its `length` could be defined so
 */
function defineLength(value, given, held) {
	const object = low32(value);
	const top = protect(value);
	const hasValue = (given & HAS_VALUE) !== 0;
	const length = hasValue ? toArrayLength(held) : 0;
	unprotect(top);
	if (
		(given & (HAS_GETTER | HAS_SETTER)) !== 0 ||
		(given & (ENUMERABLE | CONFIGURABLE)) !== 0
	) {
		return false;
	}
	const isReadonly = (flagsOf(object) & LENGTH_READONLY) !== 0;
	if (isReadonly && (given & HAS_WRITABLE) !== 0 && (given & WRITABLE) !== 0) {
		return false;
	}
	const done = !hasValue || setArrayLength(object, length);
	if ((given & HAS_WRITABLE) !== 0 && (given & WRITABLE) === 0) {
		addFlags(object, LENGTH_READONLY);
	}
	return done;
}

/**
 * @param {i64} first a value
 * @param {i64} second another
 * @returns {boolean} whether `Object.is` says they are the same
 */
function sameValue(first, second) {
	if (first === second) return true;
	if (isNumber(first) && isNumber(second)) {
		const one = numberOf(first);
		const other = numberOf(second);
		// Every NaN is the same, whatever its bits.
		return one !== one && other !== other;
	}
	if (tagOf(first) === TAG_BIGINT && tagOf(second) === TAG_BIGINT) {
		return sameBigInt(first, second);
	}
	return (
		isString(first) &&
		isString(second) &&
		lengthOf(first) === lengthOf(second) &&
		intern(first) === intern(second)
	);
}

/**
 * Defines a property as a literal or a class does: `CreateDataProperty`, or a
 * method's with other attributes.
 * @param {i64} value an object
 * @param {i64} key a key
 * @param {i64} held the property's value
 * @param {i32} flags its attributes
 * @returns {boolean} whether it could be defined
 */
function defineData(value, key, held, flags) {
	const object = low32(value);
	if (
		!isNumber(key) &&
		(flagsOf(object) & (IS_EXOTIC | NOT_EXTENSIBLE)) === 0 &&
		key !== intrinsic(KEY_LENGTH) &&
		findEntry(load32(object + OBJECT_SHAPE), key) === -1
	) {
		addProperty(object, key, flags & PLAIN, held);
		return true;
	}
	return define(value, key, flags | HAS_ALL, held, undefinedValue());
}

/**
 * `[[Set]]`.
 * @param {i64} value an object
 * @param {i64} key a key
 * @param {i64} held the property's new value
 * @param {i64} receiver what a setter is called on, the object the property goes to
 * @returns {boolean} whether it was set
 */
function setFrom(value, key, held, receiver) {
	let holder = value;
	while (isObject(holder)) {
		const kept = flagsOf(low32(holder));
		if ((kept & IS_VIEW) !== 0) {
			const index = indexOfKey(key);
			if (index === index) {
				if (isImmutable(dataOf(holder))) return false;
				if (holder === receiver) return setViewAt(holder, index, held);
				if (!getOwnElement(holder, index)) return true;
				break;
			}
		}
		if ((kept & HAS_HOOKS) !== 0) {
			return isTrue(
				callHook(HOOK_SET, 4, holder, keyValue(key), held, receiver)
			);
		}
		if (isField(holder, key)) {
			if (holder !== receiver) break;
			writeField(holder, fieldAt(holder, key), held);
			return true;
		}
		if (getOwn(holder, key)) {
			const flags = foundFlags();
			if ((flags & ACCESSOR) !== 0) {
				const setter = setterOf(foundValue());
				if (!isObject(setter)) return false;
				callWith(
					setter,
					receiver,
					1,
					held,
					undefinedValue(),
					undefinedValue(),
					undefinedValue()
				);
				return true;
			}
			if ((flags & WRITABLE) === 0) return false;
			if (holder === receiver) {
				const place = foundPlace();
				if (place !== 0) {
					touchPlace(low32(holder));
					store64(place, held);
					return true;
				}
			}
			break;
		}
		holder = getPrototype(holder);
	}
	if (!isObject(receiver)) return false;
	const target = low32(receiver);
	if (holder !== receiver && (flagsOf(target) & HAS_HOOKS) === 0) {
		if (!getOwn(receiver, key)) {
			return defineData(receiver, key, held, PLAIN);
		}
	} else if (!getOwn(receiver, key)) {
		return defineData(receiver, key, held, PLAIN);
	}
	const flags = foundFlags();
	if ((flags & ACCESSOR) !== 0 || (flags & WRITABLE) === 0) return false;
	return define(receiver, key, HAS_VALUE, held, undefinedValue());
}

/**
 * @param {i64} value any value
 * @param {i64} key a key
 * @param {i64} held the property's new value
 * @param {i32} strict `1` when failing throws
 * @returns {void}
 */
function set(value, key, held, strict) {
	if (isObject(value)) {
		const top = protect(value);
		if (
			!setFrom(value, key, held, value) &&
			(strict !== 0 || isConstant(value))
		) {
			failToSet(value, key);
		}
		unprotect(top);
		return;
	}
	if (isNullish(value)) fail(FAIL_SET_OF_NULLISH, value, keyValue(key));
	const top = protect(value);
	const done =
		!isString(value) || !getOwn(toObject(value), key)
			? setFrom(holderOf(value, key), key, held, value)
			: false;
	if (!done && strict !== 0) failToSet(value, key);
	unprotect(top);
}

/**
 * @param {i64} value an object that refused a change
 * @returns {boolean} whether it is a copy of a constant of strict code, whose change Node.js would see there: never done in silence
 */
function isConstant(value) {
	return (
		isObject(intrinsic(STRICT_CONSTANTS)) &&
		isTrue(
			callHook(
				STRICT_CONSTANTS,
				1,
				value,
				undefinedValue(),
				undefinedValue(),
				undefinedValue()
			)
		)
	);
}

/**
 * @param {i64} value an object that refused a property
 * @param {i64} key its key
 * @returns {void}
 */
function failToSet(value, key) {
	let holder = holderOf(value, key);
	while (isObject(holder) && (flagsOf(low32(holder)) & HAS_HOOKS) === 0) {
		if (getOwn(holder, key)) {
			fail(
				(foundFlags() & ACCESSOR) === 0 ? FAIL_READONLY : FAIL_NO_SETTER,
				keyValue(key),
				value
			);
		}
		holder = getPrototype(holder);
	}
	fail(
		isObject(holder) || !isObject(value) ? FAIL_READONLY : FAIL_NOT_EXTENSIBLE,
		keyValue(key),
		value
	);
}

/**
 * `set` of a name written in the program. Its cache keeps the shape and the
 * slot's offset, then for a property added the shape without it, the epoch,
 * the slot's offset and the shape with it.
 * @param {i64} value any value
 * @param {i64} key an atom
 * @param {i64} held the property's new value
 * @param {i32} strict `1` when failing throws
 * @param {i32} cache the place's cache
 * @returns {void}
 */
function setCached(value, key, held, strict, cache) {
	if (!isObject(value)) {
		set(value, key, held, strict);
		return;
	}
	const object = low32(value);
	const shape = load32(object + OBJECT_SHAPE);
	if (load32(cache) === shape) {
		touch(object);
		store64(load32(object + OBJECT_SLOTS) + load32(cache + 4), held);
		return;
	}
	if (
		load32(cache + 8) === shape &&
		load32(cache + 12) === load32(EPOCH) &&
		(flagsOf(object) & IS_PROTOTYPE) === 0
	) {
		grow(object, load32(cache + 16), load32(cache + 20), held);
		return;
	}
	set(value, key, held, strict);
	const after = load32(object + OBJECT_SHAPE);
	if (
		(flagsOf(object) & (HAS_HOOKS | IS_PROTOTYPE | IS_INSTANCE)) !== 0 ||
		(flagsOf(shape) & IS_DICTIONARY) !== 0 ||
		(flagsOf(after) & IS_DICTIONARY) !== 0 ||
		key === intrinsic(KEY_PROTOTYPE)
	) {
		return;
	}
	const index = findEntry(after, key);
	if (index === -1) return;
	const flags = load32(entryAt(after, index) + 8);
	if ((flags & (WRITABLE | ACCESSOR)) !== WRITABLE) return;
	// A setter may have changed the shape some other way.
	if (
		after !== shape &&
		(index !== load32(shape + SHAPE_COUNT) ||
			load32(after + SHAPE_COUNT) !== index + 1 ||
			load32(after + SHAPE_PROTOTYPE) !== load32(shape + SHAPE_PROTOTYPE))
	) {
		return;
	}
	if (after === shape) {
		store32(cache, shape);
		store32(cache + 4, index * 8);
		return;
	}
	store32(cache + 8, shape);
	store32(cache + 12, load32(EPOCH));
	store32(cache + 16, index * 8);
	store32(cache + 20, after);
}

/**
 * Gives an object one more property, whose slot and new shape are known.
 * @param {i32} object the object
 * @param {i32} offset where the slot is among its slots
 * @param {i32} shape the shape with the property
 * @param {i64} held the property's value
 * @returns {void}
 */
function grow(object, offset, shape, held) {
	if (offset >> 3 >= load32(object + OBJECT_SLOT_CAPACITY)) {
		reserveSlot(object, offset >> 3);
	}
	touch(object);
	store64(load32(object + OBJECT_SLOTS) + offset, held);
	store32(object + OBJECT_SHAPE, shape);
}

/**
 * Defines a property of an object literal, whose cache is that of a write
 * that adds one: no setter of a prototype is asked.
 * @param {i64} value the object, plain and new
 * @param {i64} key an atom or an array index
 * @param {i64} held the property's value
 * @param {i32} cache the place's cache
 * @returns {void}
 */
function defineCached(value, key, held, cache) {
	const object = low32(value);
	const shape = load32(object + OBJECT_SHAPE);
	if (load32(cache) === shape) {
		grow(object, load32(cache + 4), load32(cache + 8), held);
		return;
	}
	defineData(value, key, held, PLAIN);
	const after = load32(object + OBJECT_SHAPE);
	if (
		after === shape ||
		isNumber(key) ||
		((flagsOf(shape) | flagsOf(after)) & IS_DICTIONARY) !== 0
	) {
		return;
	}
	store32(cache, shape);
	store32(cache + 4, load32(shape + SHAPE_COUNT) * 8);
	store32(cache + 8, after);
}

/**
 * `length` of a value, an array's or a string's without a lookup.
 * @param {i64} value any value
 * @param {i64} key the atom `length`
 * @param {i32} cache the place's cache
 * @returns {i64} its value
 */
function getLength(value, key, cache) {
	if (isObject(value)) {
		const object = low32(value);
		if (load32(object + OBJECT_CLASS) === CLASS_ARRAY) {
			return load64(object + OBJECT_DATA);
		}
		if (
			(flagsOf(object) & IS_VIEW) !== 0 &&
			hasPlainLength(value, key, cache)
		) {
			const count = countView(object);
			return fromInt(count < 0 ? 0 : count);
		}
	} else if (isString(value)) {
		return fromInt(lengthOf(value));
	}
	// What `hasPlainLength` keeps goes, as this writes over some of it.
	if (cache !== 0 && (load32(cache) & 1) !== 0) store32(cache, 0);
	return getCached(value, key, cache);
}

/**
 * Whether a typed array's `length` is the getter it was made with. The cache
 * keeps its shape, with a bit no shape has, then where that getter was.
 * @param {i64} value a typed array
 * @param {i64} key the atom `length`
 * @param {i32} cache the place's cache
 * @returns {boolean} whether it is
 */
function hasPlainLength(value, key, cache) {
	const accessor = intrinsic(VIEW_LENGTH_ACCESSOR);
	const shape = load32(low32(value) + OBJECT_SHAPE);
	if (
		load32(cache) === (shape | 1) &&
		load32(cache + 12) === load32(EPOCH) &&
		load64(load32(load32(cache + 8) + OBJECT_SLOTS) + load32(cache + 4)) ===
			accessor
	) {
		return true;
	}
	if ((flagsOf(shape) & IS_DICTIONARY) !== 0) return false;
	let holder = value;
	while (isObject(holder) && (flagsOf(low32(holder)) & HAS_HOOKS) === 0) {
		if (getOwn(holder, key)) {
			if (foundValue() !== accessor) return false;
			const object = low32(holder);
			store32(cache, shape | 1);
			store32(cache + 4, foundPlace() - load32(object + OBJECT_SLOTS));
			store32(cache + 8, object);
			store32(cache + 12, load32(EPOCH));
			return true;
		}
		holder = getPrototype(holder);
	}
	return false;
}

/**
 * @param {i64} value any value
 * @param {i64} name any value
 * @returns {i32} where the element it names is, `0` when it takes a lookup
 */
function elementPlace(value, name) {
	if (!isObject(value) || !isNumber(name)) return 0;
	const object = low32(value);
	const index = numberOf(name);
	const at = index | 0;
	if (at !== index || at < 0) return 0;
	if (at >= load32(object + OBJECT_ELEMENT_COUNT)) return 0;
	if ((flagsOf(object) & HAS_HOOKS) !== 0) return 0;
	const place = load32(object + OBJECT_ELEMENTS) + at * 8;
	const held = load64(place);
	if (tagOf(held) !== TAG_EMPTY) return place;
	return held === holeValue() ? 0 : mappedPlace(object, place);
}

/**
 * @param {i64} value any value
 * @returns {boolean} whether it is an array whose elements can be read and written in place, unseen
 */
function isFast(value) {
	if (!isObject(value)) return false;
	const object = low32(value);
	if (
		load32(object + OBJECT_CLASS) !== CLASS_ARRAY ||
		(flagsOf(object) &
			(NOT_EXTENSIBLE | HAS_HOOKS | SLOW_ELEMENTS | LENGTH_READONLY)) !==
			0 ||
		arrayLength(object) !== load32(object + OBJECT_ELEMENT_COUNT)
	) {
		return false;
	}
	return hasNoElementsAbove(object);
}

/**
 * @param {i32} object an object
 * @returns {boolean} whether no prototype of it has an element, which a hole would show
 */
function hasNoElementsAbove(object) {
	let above = load32(load32(object + OBJECT_SHAPE) + SHAPE_PROTOTYPE);
	// What is remembered is the first realm's.
	const isUsual =
		load32(IS_ABROAD) === 0 && above === low32(intrinsic(ARRAY_PROTOTYPE));
	// An element added to a prototype alone ends no epoch.
	if (
		isUsual &&
		load32(PLAIN_EPOCH) === load32(EPOCH) &&
		load32(above + OBJECT_ELEMENT_COUNT) === 0 &&
		load32(low32(intrinsic(OBJECT_PROTOTYPE)) + OBJECT_ELEMENT_COUNT) === 0
	) {
		return true;
	}
	while (above !== 0) {
		if (
			load32(above + OBJECT_ELEMENT_COUNT) !== 0 ||
			load32(above + OBJECT_CLASS) === CLASS_STRING ||
			(flagsOf(above) & (IS_EXOTIC | SLOW_ELEMENTS)) !== 0
		) {
			return false;
		}
		above = load32(load32(above + OBJECT_SHAPE) + SHAPE_PROTOTYPE);
	}
	if (isUsual) store32(PLAIN_EPOCH, load32(EPOCH));
	return true;
}

/**
 * `[[Delete]]`.
 * @param {i64} value an object
 * @param {i64} key a key
 * @returns {boolean} whether it no longer has the property
 */
function remove(value, key) {
	const object = low32(value);
	if ((flagsOf(object) & HAS_HOOKS) !== 0) {
		return isTrue(
			callHook(
				HOOK_DELETE,
				2,
				value,
				keyValue(key),
				undefinedValue(),
				undefinedValue()
			)
		);
	}
	if (isField(value, key)) fail(FAIL_FIELD, keyValue(key), value);
	if (!getOwn(value, key)) return true;
	if ((foundFlags() & CONFIGURABLE) === 0) return false;
	if ((flagsOf(object) & IS_VIEW) !== 0) {
		const index = indexOfKey(key);
		if (index === index) return false;
	}
	if (isNumber(key) && (flagsOf(object) & SLOW_ELEMENTS) === 0) {
		// Not where it was found: that may be a parameter.
		const index = numberOf(key) | 0;
		store64(load32(object + OBJECT_ELEMENTS) + index * 8, holeValue());
		return true;
	}
	removeProperty(object, findEntry(load32(object + OBJECT_SHAPE), key));
	return true;
}

/**
 * Removes a property whether or not it may be deleted.
 * @param {i64} value an object
 * @param {i64} key the property's key, no array index
 * @returns {void}
 */
function removeOwn(value, key) {
	const object = low32(value);
	const index = findEntry(load32(object + OBJECT_SHAPE), key);
	if (index !== -1) removeProperty(object, index);
}

/**
 * @param {i64} value any value
 * @param {i64} key a key
 * @param {i32} strict `1` when failing throws
 * @returns {boolean} whether `delete` removed the property
 */
function deleteProperty(value, key, strict) {
	if (isNullish(value)) fail(FAIL_TO_OBJECT, value, undefinedValue());
	const done = remove(toObject(value), key);
	if (!done && (strict !== 0 || (isObject(value) && isConstant(value)))) {
		fail(FAIL_DELETE, keyValue(key), value);
	}
	return done;
}

/**
 * @param {i64} value any value but `undefined` and `null`
 * @returns {i64} it as an object
 */
function toObject(value) {
	if (isObject(value)) return value;
	if (isNullish(value)) fail(FAIL_TO_OBJECT, value, undefinedValue());
	const tag = tagOf(value);
	const kind = isNumber(value)
		? CLASS_NUMBER
		: tag === TAG_STRING
			? CLASS_STRING
			: tag === TAG_BOOLEAN
				? CLASS_BOOLEAN
				: tag === TAG_SYMBOL
					? CLASS_SYMBOL
					: CLASS_BIGINT;
	const object = newObject(holderOf(value, value), kind);
	store64(low32(object) + OBJECT_DATA, value);
	return object;
}

/**
 * Adds a value at an array's end, as a literal with a spread and a rest
 * parameter do, whatever the prototype has.
 * @param {i64} array an array
 * @param {i64} value the value
 * @returns {void}
 */
function push(array, value) {
	const object = low32(array);
	const count = load32(object + OBJECT_ELEMENT_COUNT);
	if (
		(flagsOf(object) & (SLOW_ELEMENTS | HAS_HOOKS)) !== 0 ||
		arrayLength(object) !== count
	) {
		defineData(array, fromNumber(arrayLength(object)), value, PLAIN);
		return;
	}
	reserveElements(object, count + 1);
	touch(object);
	store64(load32(object + OBJECT_ELEMENTS) + count * 8, value);
	store32(object + OBJECT_ELEMENT_COUNT, count + 1);
	store64(object + OBJECT_DATA, fromInt(count + 1));
}

/**
 * The names `Object.keys` lists, for an object whose elements are a vector.
 * @param {i64} value an object
 * @returns {i64} an array of them, `undefined` when it takes asking for each one
 */
function enumerableNames(value) {
	const object = low32(value);
	const flags = flagsOf(object);
	const kind = load32(object + OBJECT_CLASS);
	if ((flags & (IS_EXOTIC | SLOW_ELEMENTS)) !== 0 || kind === CLASS_STRING) {
		return undefinedValue();
	}
	const names = newArray(0, 0);
	const list = low32(names);
	const shape = load32(object + OBJECT_SHAPE);
	const used = load32(shape + SHAPE_COUNT);
	const elements = load32(object + OBJECT_ELEMENTS);
	const count = load32(object + OBJECT_ELEMENT_COUNT);
	reserveElements(list, count + used);
	for (let i = 0; i < count; i++) {
		if (load64(elements + i * 8) !== holeValue()) {
			push(names, keyValue(fromInt(i)));
		}
	}
	for (let i = 0; i < used; i++) {
		const entry = entryAt(shape, i);
		if ((load32(entry + 8) & ENUMERABLE) !== 0 && isString(load64(entry))) {
			push(names, load64(entry));
		}
	}
	return names;
}

/**
 * Copies the properties of an object into a new one, as a spread does.
 * @param {i64} target `{}`, with no property but those a spread before gave it
 * @param {i64} source an object
 * @param {i64} excluded an array of the keys left out, or `undefined`
 * @returns {boolean} whether it could, as reading each one runs nothing
 */
function copyPlain(target, source, excluded) {
	const from = low32(source);
	const shape = load32(from + OBJECT_SHAPE);
	const count = load32(shape + SHAPE_COUNT);
	if (
		load32(from + OBJECT_CLASS) !== CLASS_OBJECT ||
		(flagsOf(from) & (HAS_HOOKS | SLOW_ELEMENTS)) !== 0 ||
		load32(from + OBJECT_ELEMENT_COUNT) !== 0 ||
		(flagsOf(shape) & IS_DICTIONARY) !== 0
	) {
		return false;
	}
	let isWhole = !isObject(excluded);
	for (let i = 0; i < count; i++) {
		const entry = entryAt(shape, i);
		const flags = load32(entry + 8);
		if ((flags & ACCESSOR) !== 0) return false;
		if (flags !== PLAIN || !isString(load64(entry))) isWhole = false;
	}
	const to = low32(target);
	const slots = load32(from + OBJECT_SLOTS);
	const empty = load32(to + OBJECT_SHAPE);
	if (
		isWhole &&
		load32(empty + SHAPE_COUNT) === 0 &&
		load32(empty + SHAPE_PROTOTYPE) === load32(shape + SHAPE_PROTOTYPE)
	) {
		if (count > load32(to + OBJECT_SLOT_CAPACITY)) {
			store32(to + OBJECT_SLOTS, newBlock(count * 8));
			store32(to + OBJECT_SLOT_CAPACITY, count);
		}
		touch(to);
		copyFew(load32(to + OBJECT_SLOTS), slots, count * 8);
		store32(to + OBJECT_SHAPE, shape);
		return true;
	}
	// Names first, then symbols; a private name's key has a flag of its own.
	for (let round = 0; round < 2; round++) {
		for (let i = 0; i < count; i++) {
			const entry = entryAt(shape, i);
			const key = load64(entry);
			if (
				isString(key) === (round === 0) &&
				(round === 0 || flagsOf(low32(key)) === 0) &&
				(load32(entry + 8) & ENUMERABLE) !== 0 &&
				!isListed(excluded, key)
			) {
				defineData(target, key, load64(slots + i * 8), PLAIN);
			}
		}
	}
	return true;
}

/**
 * @param {i64} keys an array of keys, or `undefined` for none
 * @param {i64} key a key
 * @returns {boolean} whether it is one of them
 */
function isListed(keys, key) {
	if (!isObject(keys)) return false;
	const list = low32(keys);
	const elements = load32(list + OBJECT_ELEMENTS);
	const count = load32(list + OBJECT_ELEMENT_COUNT);
	for (let i = 0; i < count; i++) {
		if (load64(elements + i * 8) === key) return true;
	}
	return false;
}

/**
 * `[[OwnPropertyKeys]]`: array indexes going up, then names, then symbols.
 * @param {i64} value an object
 * @returns {i64} a new array of them, each as the program sees it
 */
function ownKeys(value) {
	const object = low32(value);
	if ((flagsOf(object) & HAS_HOOKS) !== 0) {
		return callHook(
			HOOK_KEYS,
			1,
			value,
			undefinedValue(),
			undefinedValue(),
			undefinedValue()
		);
	}
	const keys = newArray(0, 0);
	const kind = load32(object + OBJECT_CLASS);
	if (kind === CLASS_STRING) {
		const length = lengthOf(load64(object + OBJECT_DATA));
		for (let i = 0; i < length; i++) push(keys, keyValue(fromInt(i)));
	}
	if ((flagsOf(object) & IS_VIEW) !== 0) {
		const length = countView(object);
		for (let i = 0; i < length; i++) push(keys, keyValue(fromInt(i)));
	}
	const elements = load32(object + OBJECT_ELEMENTS);
	const count = load32(object + OBJECT_ELEMENT_COUNT);
	for (let i = 0; i < count; i++) {
		if (load64(elements + i * 8) !== holeValue()) {
			push(keys, keyValue(fromInt(i)));
		}
	}
	const shape = load32(object + OBJECT_SHAPE);
	const used = load32(shape + SHAPE_COUNT);
	if ((flagsOf(object) & SLOW_ELEMENTS) !== 0) pushIndexes(shape, keys, true);
	if (kind === CLASS_ARRAY || kind === CLASS_STRING) {
		push(keys, intrinsic(KEY_LENGTH));
	}
	for (let i = 0; i < used; i++) {
		const key = load64(entryAt(shape, i));
		if (isString(key)) push(keys, key);
	}
	for (let i = 0; i < used; i++) {
		const key = load64(entryAt(shape, i));
		// A private name's key is a symbol with a flag of its own.
		if (isSymbol(key) && flagsOf(low32(key)) === 0) push(keys, key);
	}
	return keys;
}

/**
 * @param {i64} value an object
 * @returns {boolean} whether `for…in` finds nothing in its prototypes, nor could tell that they were looked at
 */
function listsAlone(value) {
	let object = low32(value);
	if ((flagsOf(object) & HAS_HOOKS) !== 0) return false;
	object = load32(load32(object + OBJECT_SHAPE) + SHAPE_PROTOTYPE);
	while (object !== 0) {
		if (
			(flagsOf(object) & HAS_HOOKS) !== 0 ||
			load32(object + OBJECT_ELEMENT_COUNT) !== 0 ||
			load32(object + OBJECT_CLASS) === CLASS_STRING
		) {
			return false;
		}
		const shape = load32(object + OBJECT_SHAPE);
		const count = load32(shape + SHAPE_COUNT);
		for (let i = 0; i < count; i++) {
			const entry = entryAt(shape, i);
			if (
				(load32(entry + 8) & ENUMERABLE) !== 0 &&
				load64(entry) !== holeValue()
			) {
				return false;
			}
		}
		object = load32(shape + SHAPE_PROTOTYPE);
	}
	return true;
}

/**
 * What a method that reads every element of an array needs to look at only.
 * @param {i64} value any value
 * @returns {i64} an array of the indexes of its elements, in order; the hole when reading the others may show, or run code
 */
function elementIndexes(value) {
	const object = low32(value);
	if (
		classOf(value) !== CLASS_ARRAY ||
		(flagsOf(object) & HAS_HOOKS) !== 0 ||
		!hasNoElementsAbove(object)
	) {
		return holeValue();
	}
	const found = newArray(0, 0);
	const elements = load32(object + OBJECT_ELEMENTS);
	const count = load32(object + OBJECT_ELEMENT_COUNT);
	for (let i = 0; i < count; i++) {
		if (load64(elements + i * 8) !== holeValue()) push(found, fromInt(i));
	}
	const shape = load32(object + OBJECT_SHAPE);
	if ((flagsOf(object) & SLOW_ELEMENTS) === 0) return found;
	for (let i = 0; i < load32(shape + SHAPE_COUNT); i++) {
		const entry = entryAt(shape, i);
		if (isNumber(load64(entry)) && (load32(entry + 8) & ACCESSOR) !== 0) {
			return holeValue();
		}
	}
	pushIndexes(shape, found, false);
	return found;
}

/**
 * @param {i32} shape a shape with array indexes among its keys
 * @param {i64} keys the array they go to, in order
 * @param {boolean} isNamed whether as the program sees them, else as numbers
 * @returns {void}
 */
function pushIndexes(shape, keys, isNamed) {
	const used = load32(shape + SHAPE_COUNT);
	const sorted = newBlock((used + 1) * 8);
	let count = 0;
	for (let i = 0; i < used; i++) {
		const key = load64(entryAt(shape, i));
		if (!isNumber(key)) continue;
		store64(sorted + count * 8, key);
		count++;
	}
	// A heap sort: the greatest goes last, one at a time.
	for (let i = (count >> 1) - 1; i >= 0; i--) sink(sorted, i, count);
	for (let end = count - 1; end > 0; end--) {
		const greatest = load64(sorted);
		store64(sorted, load64(sorted + end * 8));
		store64(sorted + end * 8, greatest);
		sink(sorted, 0, end);
	}
	for (let i = 0; i < count; i++) {
		const key = load64(sorted + i * 8);
		push(keys, isNamed ? keyValue(key) : key);
	}
	release(sorted);
}

/**
 * @param {i32} heap where some numbers are, a heap but for one
 * @param {i32} from that one's place
 * @param {i32} count how many there are
 * @returns {void}
 */
function sink(heap, from, count) {
	let at = from;
	for (;;) {
		let greatest = at;
		const left = at * 2 + 1;
		if (
			left < count &&
			numberOf(load64(heap + left * 8)) > numberOf(load64(heap + greatest * 8))
		) {
			greatest = left;
		}
		if (
			left + 1 < count &&
			numberOf(load64(heap + left * 8 + 8)) >
				numberOf(load64(heap + greatest * 8))
		) {
			greatest = left + 1;
		}
		if (greatest === at) return;
		const value = load64(heap + at * 8);
		store64(heap + at * 8, load64(heap + greatest * 8));
		store64(heap + greatest * 8, value);
		at = greatest;
	}
}

/**
 * Makes the objects every other one needs.
 * @returns {void}
 */
function startObjects() {
	setIntrinsic(OBJECT_PROTOTYPE, newObject(nullValue(), CLASS_OBJECT));
	const root = rootShape(intrinsic(OBJECT_PROTOTYPE));
	const functionPrototype = newObjectOf(root, CLASS_FUNCTION);
	setIntrinsic(FUNCTION_PROTOTYPE, pack(TAG_OBJECT, functionPrototype));
	setIntrinsic(
		ARRAY_PROTOTYPE,
		newObject(intrinsic(OBJECT_PROTOTYPE), CLASS_ARRAY)
	);
	setIntrinsic(GLOBAL_OBJECT, newPlain());
}

/**
 * Names the keys the runtime itself reads, then shapes functions by them.
 * @param {i32} names where the values of `length`, `name`, `prototype` and `constructor` are
 * @returns {void}
 */
function startKeys(names) {
	for (let i = 0; i < 4; i++) {
		setIntrinsic(KEY_LENGTH + i, load64(names + i * 8));
	}
	const length = shapeWith(
		rootShape(intrinsic(FUNCTION_PROTOTYPE)),
		intrinsic(KEY_LENGTH),
		CONFIGURABLE
	);
	const name = shapeWith(length, intrinsic(KEY_NAME), CONFIGURABLE);
	setIntrinsic(FUNCTION_SHAPE, pack(TAG_INTERNAL, name));
	setIntrinsic(
		CONSTRUCTOR_SHAPE,
		pack(TAG_INTERNAL, shapeWith(name, intrinsic(KEY_PROTOTYPE), WRITABLE))
	);
	setIntrinsic(
		CLASS_SHAPE,
		pack(TAG_INTERNAL, shapeWith(name, intrinsic(KEY_PROTOTYPE), 0))
	);
}

/**
 * The prototype of a class that extends a value.
 * @param {i64} parent the value
 * @returns {i64} a new object
 */
function classPrototype(parent) {
	if (parent === nullValue()) return newObject(parent, CLASS_OBJECT);
	if (!isConstructor(parent)) {
		fail(FAIL_HERITAGE, parent, undefinedValue());
	}
	const top = protect(parent);
	const prototype = get(parent, intrinsic(KEY_PROTOTYPE));
	if (!isObject(prototype) && prototype !== nullValue()) {
		fail(FAIL_PROTOTYPE, prototype, undefinedValue());
	}
	unprotect(top);
	return newObject(prototype, CLASS_OBJECT);
}

/**
 * Ties a class's constructor, its prototype and what it extends together.
 * @param {i64} constructor the constructor, just made
 * @param {i64} prototype its instances' prototype
 * @param {i64} parent what it extends, `undefined` for nothing
 * @returns {void}
 */
function linkClass(constructor, prototype, parent) {
	const object = low32(constructor);
	touch(object);
	store64(load32(object + OBJECT_SLOTS) + 16, prototype);
	store64(object + OBJECT_EXTRA, prototype);
	if (isObject(parent)) setPrototype(constructor, parent);
	defineData(
		prototype,
		intrinsic(KEY_CONSTRUCTOR),
		constructor,
		WRITABLE | CONFIGURABLE
	);
}

/**
 * @param {i64} name a private name as the program writes it
 * @returns {i64} its key, a symbol nothing else can name
 */
function newPrivate(name) {
	const key = newSymbol(name);
	addFlags(low32(key), 1);
	return key;
}

/**
 * @param {i64} value any value
 * @param {i64} key a private name's key
 * @returns {boolean} whether it has that private name
 */
function hasPrivate(value, key) {
	return (
		isObject(value) &&
		findEntry(load32(low32(value) + OBJECT_SHAPE), key) !== -1
	);
}

/**
 * @param {i64} value an object
 * @param {i64} key a private name's key
 * @param {i64} held its value, a method or its accessors
 * @param {i32} flags its attributes: a field is writable, a method not
 * @returns {void}
 */
function addPrivate(value, key, held, flags) {
	if (hasPrivate(value, key)) fail(FAIL_PRIVATE_TWICE, key, value);
	if ((flagsOf(low32(value)) & NOT_EXTENSIBLE) !== 0) {
		fail(FAIL_PRIVATE_FROZEN, key, value);
	}
	addProperty(low32(value), key, flags, held);
}

/**
 * @param {i64} value an object with a private accessor
 * @param {i64} key the private name's key
 * @param {i64} method its other half
 * @param {i32} isGetter `1` for a getter
 * @returns {void}
 */
function fillAccessor(value, key, method, isGetter) {
	const object = low32(value);
	const index = findEntry(load32(object + OBJECT_SHAPE), key);
	const cell = low32(load64(load32(object + OBJECT_SLOTS) + index * 8));
	touch(cell);
	store64(cell + (isGetter === 0 ? ACCESSOR_SETTER : ACCESSOR_GETTER), method);
}

/**
 * @param {i64} value any value
 * @param {i64} key a private name's key
 * @returns {i32} where its entry is, once it is known to have one
 */
function privateEntry(value, key) {
	if (!hasPrivate(value, key)) fail(FAIL_NO_PRIVATE, key, value);
	return findEntry(load32(low32(value) + OBJECT_SHAPE), key);
}

/**
 * @param {i64} value any value
 * @param {i64} key a private name's key
 * @returns {i64} what the name holds
 */
function getPrivate(value, key) {
	const index = privateEntry(value, key);
	const object = low32(value);
	const held = load64(load32(object + OBJECT_SLOTS) + index * 8);
	const entry = entryAt(load32(object + OBJECT_SHAPE), index);
	if ((load32(entry + 8) & ACCESSOR) === 0) return held;
	const getter = getterOf(held);
	if (!isObject(getter)) fail(FAIL_NO_PRIVATE_GETTER, key, value);
	const top = chargeStack(GETTER_CHARGE);
	const result = invoke(getter, value, undefinedValue(), 0, top);
	unprotect(top);
	return result;
}

/**
 * @param {i64} value any value
 * @param {i64} key a private name's key
 * @param {i64} held what it holds from now on
 * @returns {void}
 */
function setPrivate(value, key, held) {
	if (!hasPrivate(value, key)) fail(FAIL_NO_PRIVATE_TO_SET, key, value);
	const index = privateEntry(value, key);
	const object = low32(value);
	const place = load32(object + OBJECT_SLOTS) + index * 8;
	const flags = load32(entryAt(load32(object + OBJECT_SHAPE), index) + 8);
	if ((flags & ACCESSOR) !== 0) {
		const setter = setterOf(load64(place));
		if (!isObject(setter)) fail(FAIL_NO_PRIVATE_SETTER, key, value);
		callWith(
			setter,
			value,
			1,
			held,
			undefinedValue(),
			undefinedValue(),
			undefinedValue()
		);
		return;
	}
	if ((flags & WRITABLE) === 0) fail(FAIL_PRIVATE_READONLY, key, value);
	touch(object);
	store64(place, held);
}

/**
 * @param {i64} value an object
 * @returns {i32} its class
 */
function classOf(value) {
	return isObject(value) ? load32(low32(value) + OBJECT_CLASS) : -1;
}

/**
 * @param {i64} value an object of the library
 * @param {i32} kind its class
 * @returns {void}
 */
function setClass(value, kind) {
	store32(low32(value) + OBJECT_CLASS, kind);
}

/**
 * @param {i64} value an object, no function
 * @returns {i64} what it is made of, an internal slot
 */
function dataOf(value) {
	return load64(low32(value) + OBJECT_DATA);
}

/**
 * @param {i64} value an object, no function
 * @param {i64} data what it is made of
 * @returns {void}
 */
function setData(value, data) {
	touch(low32(value));
	store64(low32(value) + OBJECT_DATA, data);
}

/**
 * @param {i64} value an object
 * @returns {i64} its second internal slot, a method's home object
 */
function extraOf(value) {
	return load64(low32(value) + OBJECT_EXTRA);
}

/**
 * @param {i64} value an object
 * @param {i64} extra its second internal slot
 * @returns {void}
 */
function setExtra(value, extra) {
	touch(low32(value));
	store64(low32(value) + OBJECT_EXTRA, extra);
}

/**
 * @param {i64} value an object
 * @returns {i32} its flags
 */
function objectFlags(value) {
	return flagsOf(low32(value));
}

/**
 * @param {i64} value an object
 * @param {i32} flags what its flags become
 * @returns {void}
 */
function setObjectFlags(value, flags) {
	const object = low32(value);
	const shape = load32(object + OBJECT_SHAPE);
	if (
		(flags & HAS_HOOKS) !== 0 &&
		(load32(shape + SHAPE_PROTOTYPE) === 0 ||
			(flagsOf(shape) & IS_DICTIONARY) !== 0)
	) {
		// So that no cached access to an object without a prototype fits it.
		ownShape(object);
	}
	store16(object + FLAGS, flags);
}

/**
 * @param {i32} callee a function's cell
 * @returns {i32} the place in the table of its own code
 */
function functionIndex(callee) {
	const index = load32(callee + OBJECT_DATA);
	return index === load32(CROSSING) ? load32(callee + FUNCTION_INDEX) : index;
}

/**
 * @param {i64} value a function
 * @returns {i32} the place in the table of its own code
 */
function functionPlace(value) {
	return functionIndex(low32(value));
}

/**
 * `GetFunctionRealm`.
 * @param {i64} value a function, or a proxy of one
 * @returns {i32} its realm's table of intrinsics, `0` for a revoked proxy
 */
function realmOf(value) {
	let callee = value;
	for (;;) {
		if (!isObject(callee)) return 0;
		const object = low32(callee);
		if (classOf(callee) === CLASS_PROXY) {
			callee = proxyTarget(callee);
		} else if ((flagsOf(object) & IS_BOUND) !== 0) {
			callee = extraOf(callee);
		} else if (load32(object + OBJECT_DATA) === load32(CROSSING)) {
			return load32(object + FUNCTION_REALM);
		} else {
			return load32(HOME_REALM);
		}
	}
}

/**
 * @param {i32} callee a function's cell
 * @returns {i32} the table of intrinsics of the realm its code runs in
 */
function homeOf(callee) {
	// A proxy runs in the realm that calls it.
	if (classOf(pack(TAG_OBJECT, callee)) === CLASS_PROXY) {
		return load32(INTRINSICS);
	}
	return load32(callee + OBJECT_DATA) === load32(CROSSING)
		? load32(callee + FUNCTION_REALM)
		: load32(HOME_REALM);
}

/**
 * Has the intrinsics be those of another realm.
 * @param {i32} realm the realm's table
 * @returns {void}
 */
function enterRealm(realm) {
	store32(INTRINSICS, realm);
	store32(IS_ABROAD, realm === load32(HOME_REALM) ? 0 : 1);
}

/**
 * Makes an object run a function's code when it is called.
 * @param {i64} target the object, whose own first internal slot goes
 * @param {i64} source the function
 * @returns {void}
 */
function copyCode(target, source) {
	const object = low32(target);
	touch(object);
	store64(object + OBJECT_DATA, load64(low32(source) + OBJECT_DATA));
	// Not the realm the function is of: see `homeOf`.
	store32(object + OBJECT_DATA, functionIndex(low32(source)));
	addFlags(object, IS_CALLABLE);
}

/**
 * Hands an array's elements over to another object, copying only a few.
 * @param {i64} target an object without elements
 * @param {i64} array an array nothing else uses
 * @returns {void}
 */
function moveElements(target, array) {
	const to = low32(target);
	const from = low32(array);
	if (load32(from + OBJECT_ELEMENTS) === from + OBJECT_SIZE) {
		reserveElements(from, load32(from + OBJECT_ELEMENT_CAPACITY) + 1);
	}
	touch(to);
	store32(to + OBJECT_ELEMENTS, load32(from + OBJECT_ELEMENTS));
	store32(to + OBJECT_ELEMENT_COUNT, load32(from + OBJECT_ELEMENT_COUNT));
	store32(to + OBJECT_ELEMENT_CAPACITY, load32(from + OBJECT_ELEMENT_CAPACITY));
	store32(from + OBJECT_ELEMENTS, 0);
	store32(from + OBJECT_ELEMENT_COUNT, 0);
	store32(from + OBJECT_ELEMENT_CAPACITY, 0);
	store64(from + OBJECT_DATA, fromInt(0));
}

/**
 * @param {i64} target what the proxy stands for
 * @param {i64} handler the object with its traps
 * @param {i64} code the function a call of it runs, `undefined` for none
 * @returns {i64} a proxy, whose second internal slot holds both
 */
function newProxy(target, handler, code) {
	const proxy = newObject(nullValue(), CLASS_PROXY);
	const object = low32(proxy);
	const record = newScope(0, 2, handler);
	store64(record + SCOPE_SLOTS, target);
	store64(object + OBJECT_EXTRA, pack(TAG_INTERNAL, record));
	// So that no cached access to an object without a prototype fits it.
	ownShape(object);
	addFlags(object, HAS_HOOKS);
	store64(object + OBJECT_DATA, target);
	if (isObject(code)) copyCode(proxy, code);
	if (isConstructor(target)) addFlags(object, IS_CONSTRUCTOR | MAKES_THIS);
	return proxy;
}

/**
 * @param {i64} proxy a proxy
 * @returns {i64} what it stands for, `null` once revoked
 */
function proxyTarget(proxy) {
	return load64(low32(extraOf(proxy)) + SCOPE_SLOTS);
}

/**
 * @param {i64} proxy a proxy
 * @returns {i64} the object with its traps, `null` once revoked
 */
function proxyHandler(proxy) {
	return load64(low32(extraOf(proxy)) + SCOPE_SLOTS + 8);
}

/**
 * @param {i64} proxy a proxy, whose every operation throws from now on
 * @returns {void}
 */
function revokeProxy(proxy) {
	const record = low32(extraOf(proxy));
	store64(record + SCOPE_SLOTS, nullValue());
	store64(record + SCOPE_SLOTS + 8, nullValue());
	if (!isCallable(proxy)) setData(proxy, nullValue());
}

/**
 * Has every operation on an object throw, as one on a revoked proxy does:
 * strict code has it. What it holds stays, for `unlockObject`.
 * @param {i64} value an object, no function and no proxy
 * @param {i64} message what the error says, a string
 * @returns {void}
 */
function lockObject(value, message) {
	const object = low32(value);
	const record = newScope(0, LOCK_COUNT, nullValue());
	store64(record + SCOPE_SLOTS + 8, message);
	store64(record + LOCKED_DATA, load64(object + OBJECT_DATA));
	store64(record + LOCKED_EXTRA, load64(object + OBJECT_EXTRA));
	store64(record + LOCKED_CLASS, fromInt(load32(object + OBJECT_CLASS)));
	store64(record + LOCKED_FLAGS, fromInt(flagsOf(object)));
	// So that no cached access fits it.
	ownShape(object);
	addFlags(object, HAS_HOOKS);
	touch(object);
	store32(object + OBJECT_CLASS, CLASS_PROXY);
	store64(object + OBJECT_DATA, nullValue());
	store64(object + OBJECT_EXTRA, pack(TAG_INTERNAL, record));
}

/**
 * @param {i64} value what `lockObject` locked
 * @returns {void}
 */
function unlockObject(value) {
	const object = low32(value);
	const record = low32(extraOf(value));
	touch(object);
	store32(object + OBJECT_CLASS, numberOf(load64(record + LOCKED_CLASS)) | 0);
	store16(object + FLAGS, numberOf(load64(record + LOCKED_FLAGS)) | 0);
	store64(object + OBJECT_DATA, load64(record + LOCKED_DATA));
	store64(object + OBJECT_EXTRA, load64(record + LOCKED_EXTRA));
}

/**
 * @param {i64} value any value
 * @returns {i64} what an operation on it says, `undefined` for what is not locked
 */
function lockOf(value) {
	if (classOf(value) !== CLASS_PROXY) return undefinedValue();
	const handler = proxyHandler(value);
	return isString(handler) ? handler : undefinedValue();
}

/**
 * `IsArray`.
 * @param {i64} value any value
 * @returns {boolean} whether it is an array, or a proxy of one
 */
function isArray(value) {
	let at = value;
	while (classOf(at) === CLASS_PROXY) {
		const target = proxyTarget(at);
		if (!isObject(target)) fail(FAIL_REVOKED, fromInt(0), lockOf(at));
		at = target;
	}
	return classOf(at) === CLASS_ARRAY;
}

/**
 * @param {i64} value any value
 * @returns {boolean} whether it is a proxy that was revoked
 */
function isRevoked(value) {
	return classOf(value) === CLASS_PROXY && !isObject(proxyTarget(value));
}

module.exports = {
	CLASS_ARRAY,
	CLASS_FUNCTION,
	HAS_HOOKS,
	IS_PROTOTYPE,
	addPrivate,
	addProperty,
	arrayLength,
	call,
	callHook,
	callWith,
	chargeStack,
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
	entryAt,
	enumerableNames,
	extraOf,
	fail,
	failStack,
	fillAccessor,
	findEntry,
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
	invoke,
	isArray,
	isCallable,
	isConstructor,
	isExtensible,
	isFast,
	isListed,
	isRevoked,
	isTrue,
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
	newObjectOf,
	newPlain,
	newPrivate,
	newProxy,
	objectFlags,
	ownKeys,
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
	reserveElements,
	reserveSlot,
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
	touchPlace,
	unlockObject,
	unprotect
};
