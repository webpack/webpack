/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Handles: the objects dynamic code holds instances of strict classes by. An
 * instance has one handle at most, so `===` tells what it does in Node.js.
 *
 * One of the two sides owns it. What strict code gives away is the handle's,
 * freed once the collector finds the handle unreachable. Passed on as `T`, it is
 * strict code's again, and when that lets go of it while the handle still is
 * reachable, it is not freed but the handle's from there on (`keepInstance`).
 * So a handle never outlives its instance. A counted instance counts its
 * handle as one more holder.
 *
 * What a `RefCell` checks, a handle does, as strict code trusts what it borrows
 * to stay as it is: `acquireInstance` fails while a call up the stack holds the
 * instance in a way that does not go with it, or may, as strict code owns it.
 */

/** @import { i32, i64 } from "../ironclad.d.ts" */

const { release } = require("../heap");
const {
	copyBytes,
	load32,
	load64,
	low32,
	store32,
	store64,
	trap
} = require("../memory");
const { readInstance } = require("./adapters");
const { elementAt } = require("./arrays");
const {
	INSTANCES,
	INSTANCE_CAPACITY,
	INSTANCE_COUNT,
	LOOSE_COUNT,
	OBJECT_CLASS,
	OBJECT_DATA,
	OBJECT_SHAPE,
	OBJECT_SLOTS,
	RECORD_ADDRESS,
	RECORD_HANDLE,
	RECORD_HELD,
	RECORD_HOLDERS,
	RECORD_IS_OWNED,
	RECORD_KIND,
	RECORD_NEXT,
	RECORD_OFFSET,
	RECORD_PARENT,
	RECORD_SIZE,
	RECORD_STATE,
	RECORD_WINDOWS,
	SHAPE_COUNT,
	STRICT_DEPTH,
	TAG_OBJECT,
	addFlags,
	bucketOf,
	fromInt,
	isObject,
	newBlock,
	numberOf,
	pack,
	parentOf,
	undefinedValue
} = require("./cells");
const {
	addProperty,
	callHook,
	callWith,
	intrinsic,
	newObjectOf,
	reserveSlot
} = require("./objects");

// `FIELD` and `IS_INSTANCE` of `objects.js`, and a handle's class.
const FIELD = 1024;
const IS_INSTANCE = 32768;
const CLASS_INSTANCE = 170;

// Places in the table of intrinsics that `library/strict.js` fills.
const STRICT_TEMPLATES = 390;
const STRICT_WRITERS = 391;
const STRICT_UNREADABLE = 392;

// What a record holds as borrowed when nothing tells who owns its instance.
const LOOSE = 1;
const FIRST_CAPACITY = 64;

/**
 * @param {i32} address an instance's
 * @returns {i32} its record, `0` when it has no handle
 */
function recordAt(address) {
	if (load32(INSTANCE_COUNT) === 0) return 0;
	let record = load32(bucketOf(address));
	while (record !== 0 && load32(record + RECORD_ADDRESS) !== address) {
		record = load32(record + RECORD_NEXT);
	}
	return record;
}

/**
 * @param {i64} value any value
 * @returns {i32} its record, `0` for what is no handle
 */
function recordOf(value) {
	if (!isObject(value)) return 0;
	const object = low32(value);
	return load32(object + OBJECT_CLASS) === CLASS_INSTANCE
		? numberOf(load64(object + OBJECT_DATA)) | 0
		: 0;
}

/**
 * @param {i64} value any value
 * @returns {i32} its class's number, `-1` for what is no handle
 */
function kindOf(value) {
	const record = recordOf(value);
	return record === 0 ? -1 : load32(record + RECORD_KIND);
}

/**
 * Borrows an instance strict code reads off an object of dynamic code's.
 * @param {i64} handle its handle
 * @returns {i32} where it is, `0` when it is in use
 */
function lendInstance(handle) {
	const record = recordOf(handle);
	return acquireInstance(record, true) ? load32(record + RECORD_ADDRESS) : 0;
}

/**
 * @param {i64} handle a handle
 * @returns {i32} where its instance is
 */
function addressOfInstance(handle) {
	return load32(recordOf(handle) + RECORD_ADDRESS);
}

/**
 * @param {i64} handle what `lendInstance` borrowed
 * @returns {void}
 */
function returnInstance(handle) {
	releaseInstance(recordOf(handle));
}

/**
 * Makes room for twice as many records.
 * @returns {void}
 */
function growInstances() {
	const old = load32(INSTANCES);
	const count = load32(INSTANCE_CAPACITY);
	const capacity = count === 0 ? FIRST_CAPACITY : count * 2;
	const buckets = newBlock(capacity * 4);
	for (let i = 0; i < capacity; i++) store32(buckets + i * 4, 0);
	store32(INSTANCES, buckets);
	store32(INSTANCE_CAPACITY, capacity);
	for (let i = 0; i < count; i++) {
		let record = load32(old + i * 4);
		while (record !== 0) {
			const next = load32(record + RECORD_NEXT);
			linkRecord(record);
			record = next;
		}
	}
	if (old !== 0) release(old);
}

/**
 * @param {i32} record a record in no bucket
 * @returns {void}
 */
function linkRecord(record) {
	const bucket = bucketOf(load32(record + RECORD_ADDRESS));
	store32(record + RECORD_NEXT, load32(bucket));
	store32(bucket, record);
}

/**
 * Gives a property of an object handles are made from its place among the fields.
 * @param {i64} template the object
 * @param {i64} key the field's name
 * @param {i32} field its number
 * @returns {void}
 */
function addField(template, key, field) {
	// `PLAIN`, as `getOwn` tells it.
	addProperty(low32(template), key, FIELD | 7, fromInt(field));
}

/**
 * @param {i32} address an instance
 * @param {i32} kind its class's number
 * @param {i32} holders where it counts its holders, `-1` when it does not, `-2` when nothing frees it
 * @param {boolean} isGiven whether strict code gives it away, and lends it if not
 * @param {i32} parent the record of the instance whose field it was read from, `0` for none
 * @param {i32} offset where that field is
 * @returns {i64} its handle
 */
function handleOf(address, kind, holders, isGiven, parent, offset) {
	const known = recordAt(address);
	if (known !== 0) {
		if (isGiven && holders >= 0) {
			store32(address + holders, load32(address + holders) - 1);
		} else if (isGiven) {
			store32(known + RECORD_IS_OWNED, 1);
			store32(known + RECORD_PARENT, 0);
		} else if (
			parent !== 0 &&
			(holders >= 0 || load32(known + RECORD_IS_OWNED) === 0)
		) {
			store32(known + RECORD_PARENT, parent);
			store32(known + RECORD_OFFSET, offset);
		}
		return pack(TAG_OBJECT, load32(known + RECORD_HANDLE));
	}
	const template = elementAt(intrinsic(STRICT_TEMPLATES), kind);
	if (!isObject(template)) trap();
	const shape = load32(low32(template) + OBJECT_SHAPE);
	const handle = newObjectOf(shape, CLASS_INSTANCE);
	addFlags(handle, IS_INSTANCE);
	const count = load32(shape + SHAPE_COUNT);
	for (let i = 0; i < count; i++) reserveSlot(handle, i);
	copyBytes(
		load32(handle + OBJECT_SLOTS),
		load32(low32(template) + OBJECT_SLOTS),
		count * 8
	);
	if (load32(INSTANCE_COUNT) >= load32(INSTANCE_CAPACITY)) growInstances();
	const record = newBlock(RECORD_SIZE);
	store32(record + RECORD_ADDRESS, address);
	store32(record + RECORD_HANDLE, handle);
	store32(record + RECORD_KIND, kind);
	store32(record + RECORD_STATE, 0);
	store32(record + RECORD_IS_OWNED, isGiven || holders >= 0 ? 1 : 0);
	store32(record + RECORD_WINDOWS, 0);
	store32(record + RECORD_HELD, 0);
	store32(record + RECORD_PARENT, isGiven ? 0 : parent);
	store32(record + RECORD_OFFSET, offset);
	store32(record + RECORD_HOLDERS, holders);
	linkRecord(record);
	store32(INSTANCE_COUNT, load32(INSTANCE_COUNT) + 1);
	store64(handle + OBJECT_DATA, fromInt(record));
	if (holders >= 0 && !isGiven) {
		store32(address + holders, load32(address + holders) + 1);
	}
	return pack(TAG_OBJECT, handle);
}

/**
 * Asked before strict code frees an instance.
 * @param {i32} address the instance
 * @returns {boolean} whether it has a handle, which owns it from here on
 */
function keepInstance(address) {
	const record = recordAt(address);
	if (record === 0) return false;
	store32(record + RECORD_IS_OWNED, 1);
	store32(record + RECORD_PARENT, 0);
	return true;
}

/**
 * @param {i32} record a record
 * @returns {boolean} whether its state says all there is of who uses the instance, as strict code does not own it or lends it now
 */
function isGoverned(record) {
	if (
		load32(record + RECORD_STATE) !== 0 ||
		load32(record + RECORD_WINDOWS) !== 0
	) {
		return true;
	}
	const holders = load32(record + RECORD_HOLDERS);
	return holders < 0
		? load32(record + RECORD_IS_OWNED) === 1
		: load32(load32(record + RECORD_ADDRESS) + holders) === 1;
}

/**
 * Borrows an instance for a call, as `RefCell::try_borrow` does.
 * @param {i32} record its record
 * @param {boolean} isMutable whether the call may write it
 * @returns {boolean} whether it could be
 */
function acquireInstance(record, isMutable) {
	const state = load32(record + RECORD_STATE);
	if (isMutable ? state !== 0 : state < 0) return false;
	if (!isGoverned(record)) {
		const parent = parentOf(record);
		if (parent !== 0) {
			if (!acquireInstance(parent, isMutable)) return false;
			store32(record + RECORD_HELD, parent);
		} else {
			// Whoever owns it is not known: nothing else may be borrowed meanwhile.
			if (load32(STRICT_DEPTH) !== 0) return false;
			store32(record + RECORD_HELD, LOOSE);
			store32(LOOSE_COUNT, load32(LOOSE_COUNT) + 1);
		}
	} else if (
		state === 0 &&
		load32(record + RECORD_WINDOWS) === 0 &&
		load32(LOOSE_COUNT) !== 0
	) {
		return false;
	}
	store32(record + RECORD_STATE, isMutable ? -1 : state + 1);
	return true;
}

/**
 * @param {i32} record what `acquireInstance` borrowed
 * @returns {void}
 */
function releaseInstance(record) {
	const state = load32(record + RECORD_STATE);
	const left = state < 0 ? 0 : state - 1;
	store32(record + RECORD_STATE, left);
	if (left !== 0) return;
	const held = load32(record + RECORD_HELD);
	store32(record + RECORD_HELD, 0);
	if (held === LOOSE) store32(LOOSE_COUNT, load32(LOOSE_COUNT) - 1);
	else if (held !== 0) releaseInstance(held);
}

/**
 * Moves an instance into strict code.
 * @param {i32} record its record
 * @returns {boolean} whether it could be: it was the handle's, and nothing uses it
 */
function giveInstance(record) {
	const holders = load32(record + RECORD_HOLDERS);
	if (holders === -2) return true;
	if (holders >= 0) {
		const count = load32(record + RECORD_ADDRESS) + holders;
		store32(count, load32(count) + 1);
		return true;
	}
	if (
		load32(record + RECORD_IS_OWNED) === 0 ||
		load32(record + RECORD_STATE) !== 0 ||
		load32(record + RECORD_WINDOWS) !== 0 ||
		load32(LOOSE_COUNT) !== 0
	) {
		return false;
	}
	store32(record + RECORD_IS_OWNED, 0);
	return true;
}

/**
 * Takes back what `giveInstance` moved, for a call that is not made.
 * @param {i32} record its record
 * @returns {void}
 */
function takeInstance(record) {
	const holders = load32(record + RECORD_HOLDERS);
	if (holders >= 0) {
		const count = load32(record + RECORD_ADDRESS) + holders;
		store32(count, load32(count) - 1);
	} else if (holders === -1) {
		store32(record + RECORD_IS_OWNED, 1);
	}
}

/**
 * Lends a handle what strict code that calls dynamic code has borrowed itself.
 * @param {i64} handle the handle
 * @param {boolean} isMutable whether it may be written meanwhile
 * @returns {i64} what `closeInstance` puts back
 */
function openInstance(handle, isMutable) {
	const record = recordOf(handle);
	const saved =
		(BigInt(load32(record + RECORD_HELD)) << BigInt(32)) |
		(BigInt(load32(record + RECORD_STATE)) & BigInt(4294967295));
	store32(record + RECORD_WINDOWS, load32(record + RECORD_WINDOWS) + 1);
	store32(record + RECORD_STATE, isMutable ? 0 : 1);
	store32(record + RECORD_HELD, 0);
	return saved;
}

/**
 * @param {i64} handle a handle
 * @param {i64} saved what `openInstance` returned
 * @returns {void}
 */
function closeInstance(handle, saved) {
	const record = recordOf(handle);
	store32(record + RECORD_WINDOWS, load32(record + RECORD_WINDOWS) - 1);
	store32(record + RECORD_STATE, low32(saved));
	store32(record + RECORD_HELD, low32(saved >> BigInt(32)));
}

/**
 * @param {i32} field the number of a field that cannot be read
 * @returns {void}
 */
function failField(field) {
	callHook(
		STRICT_UNREADABLE,
		1,
		fromInt(field),
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
	trap();
}

/**
 * Reads a field where the instance keeps it, whoever uses that one.
 * @param {i64} value a handle
 * @param {i64} field the field's number, as its slot holds it
 * @returns {i64} the field's value, `UNREADABLE` of `objects.js` when it does not cross
 */
function readField(value, field) {
	const record = recordOf(value);
	return readInstance(
		numberOf(field) | 0,
		load32(record + RECORD_ADDRESS),
		record
	);
}

/**
 * @param {i64} value a handle
 * @param {i64} field the field's number, as its slot holds it
 * @param {i64} held what it becomes
 * @returns {void}
 */
function writeField(value, field, held) {
	callWith(
		elementAt(intrinsic(STRICT_WRITERS), numberOf(field)),
		undefinedValue(),
		2,
		value,
		held,
		undefinedValue(),
		undefinedValue()
	);
}

module.exports = {
	acquireInstance,
	addField,
	addressOfInstance,
	closeInstance,
	failField,
	giveInstance,
	handleOf,
	keepInstance,
	kindOf,
	lendInstance,
	openInstance,
	readField,
	recordOf,
	releaseInstance,
	returnInstance,
	takeInstance,
	writeField
};
