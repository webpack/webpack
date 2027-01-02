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
 * A typed array has no copy either: a view on the dynamic side shows the bytes
 * strict code has. Both may use it at once, so nothing borrows it; its record
 * counts strict code's owners, and the last of the two sides frees it. Strict
 * code needs the length in front of the elements, so one that shows a part of
 * its buffer is copied for a call: each time the other side runs, what strict
 * code wrote goes to the buffer, and what it holds then comes back.
 *
 * What a `RefCell` checks, a handle does, as strict code trusts what it borrows
 * to stay as it is: `acquireInstance` fails while a call up the stack holds the
 * instance in a way that does not go with it, or may, as strict code owns it.
 */

/** @import { i32, i64 } from "../ironclad.d.ts" */

const { allocate, release } = require("../heap");
const {
	copyBytes,
	fillBytes,
	load32,
	load64,
	load8,
	low32,
	store32,
	store64,
	store8,
	trap
} = require("../memory");
const { readInstance } = require("./adapters");
const { elementAt } = require("./arrays");
const { countView } = require("./buffers");
const {
	BUFFER_BYTES,
	BUFFER_LENGTH,
	BUFFER_MAXIMUM,
	BUFFER_RECORD,
	COPIES,
	INSTANCES,
	INSTANCE_CAPACITY,
	INSTANCE_COUNT,
	LOOSE_COUNT,
	OBJECT_CLASS,
	OBJECT_DATA,
	OBJECT_SHAPE,
	OBJECT_SLOTS,
	PAUSED_COPIES,
	RECORD_ADDRESS,
	RECORD_BUFFER,
	RECORD_HANDLE,
	RECORD_HELD,
	RECORD_HOLDERS,
	RECORD_IS_OWNED,
	RECORD_KIND,
	RECORD_NEXT,
	RECORD_OFFSET,
	RECORD_OWNERS,
	RECORD_PARENT,
	RECORD_SIZE,
	RECORD_STATE,
	RECORD_WINDOWS,
	SHAPE_COUNT,
	STRICT_DEPTH,
	TAG_OBJECT,
	VIEW_CELL,
	VIEW_LENGTH,
	VIEW_OFFSET,
	VIEW_SHIFT,
	addFlags,
	bucketOf,
	countBytes,
	flagsOf,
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
	protect,
	reserveSlot,
	unprotect
} = require("./objects");

// `FIELD` and `IS_INSTANCE` of `objects.js`, and a handle's class.
const FIELD = 1024;
const IS_INSTANCE = 32768;
const CLASS_INSTANCE = 170;

// The flag of a typed array, and the class of a buffer that is not shared.
const IS_VIEW = 16384;
const CLASS_ARRAY_BUFFER = 90;
// A flag of a buffer, and where strict code has the elements of a typed array.
const IS_IMMUTABLE = 2;
const VIEW_HEADER = 4;
// What a typed array's class is added to for the number of its kind, and the
// first and last strict code has, `Uint8ClampedArray` and `Float16Array` aside.
const VIEW_KINDS = 1000;
const INT8 = 93;
const UINT8_CLAMPED = 95;
const FLOAT16 = 98;
const UINT32 = 100;
// What is kept of a typed array strict code has a copy of: the next one, its
// record, what the buffer held, and how many elements there were.
const COPY_NEXT = 0;
const COPY_RECORD = 4;
const COPY_BEFORE = 8;
const COPY_COUNT = 12;
const COPY_SIZE = 16;
// What `STRICT_VIEW` is asked to throw.
const IS_PART = -1;
const IS_CHANGED = -2;

// What the place of an array's type among those dynamic code reads in place is
// added to for the number of its kind, and where `arrays.js` has its parts.
const LIST_KINDS = 2000;
// What the kind of a function strict code gives counts on from: its place in the table.
const FUNCTION_KINDS = 1000000;
const LIST_LENGTH = 0;
const LIST_SLOT = 8;
const LIST_DATA = 12;

// Places in the table of intrinsics that `library/strict.js` fills.
const STRICT_TEMPLATES = 390;
const STRICT_WRITERS = 391;
const STRICT_UNREADABLE = 392;
const STRICT_VIEW = 418;
const STRICT_LIST = 419;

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
 * @param {i64} handle a handle of an instance or an array
 * @returns {i32} its record
 */
function recordIn(handle) {
	return numberOf(load64(low32(handle) + OBJECT_DATA)) | 0;
}

/**
 * @param {i64} value any value
 * @returns {i32} its record, `0` for what is no handle
 */
function recordOf(value) {
	if (!isObject(value)) return 0;
	const object = low32(value);
	if (load32(object + OBJECT_CLASS) === CLASS_INSTANCE) {
		return numberOf(load64(object + OBJECT_DATA)) | 0;
	}
	return (flagsOf(object) & IS_VIEW) === 0 ? 0 : recordOfView(object);
}

/**
 * Has the bytes of a typed array of dynamic code's be where strict code can use them.
 * @param {i32} view the typed array
 * @returns {i32} its record, `0` when strict code cannot: it is one of several that show its buffer, or that may change or not be written
 */
function recordOfView(view) {
	const cell = load32(view + VIEW_CELL);
	const known = load32(cell + BUFFER_RECORD);
	if (known !== 0 && load32(known + RECORD_HANDLE) === view) return known;
	let copy = load32(COPIES);
	while (copy !== load32(PAUSED_COPIES)) {
		const record = load32(copy + COPY_RECORD);
		if (load32(record + RECORD_HANDLE) === view) return record;
		copy = load32(copy + COPY_NEXT);
	}
	if (known !== 0) return 0;
	const kind = load32(view + OBJECT_CLASS);
	const length = load32(view + VIEW_LENGTH);
	const bytes = load32(cell + BUFFER_LENGTH);
	const buffer = low32(load64(view + OBJECT_DATA));
	if (
		kind < INT8 ||
		kind > UINT32 ||
		kind === UINT8_CLAMPED ||
		kind === FLOAT16 ||
		length < 0 ||
		load32(view + VIEW_OFFSET) !== 0 ||
		length << load32(view + VIEW_SHIFT) !== bytes ||
		load32(cell + BUFFER_MAXIMUM) !== -1 ||
		flagsOf(cell) !== 0 ||
		load32(buffer + OBJECT_CLASS) !== CLASS_ARRAY_BUFFER
	) {
		return 0;
	}
	const block = allocate(bytes + VIEW_HEADER);
	if (block === 0) trap();
	store32(block, length);
	const old = load32(cell + BUFFER_BYTES);
	copyBytes(block + VIEW_HEADER, old, bytes);
	release(old);
	store32(cell + BUFFER_BYTES, block + VIEW_HEADER);
	return addView(view, block, 0);
}

/**
 * @param {i32} view a typed array that shows strict code's bytes
 * @param {i32} address where strict code has it
 * @param {i32} owners how many strict owners it has
 * @returns {i32} a record for it
 */
function addView(view, address, owners) {
	const record = addRecord(
		address,
		view,
		VIEW_KINDS + load32(view + OBJECT_CLASS),
		-1
	);
	store32(record + RECORD_BUFFER, low32(load64(view + OBJECT_DATA)));
	store32(record + RECORD_OWNERS, owners);
	store32(record + RECORD_IS_OWNED, owners === 0 ? 1 : 0);
	store32(load32(view + VIEW_CELL) + BUFFER_RECORD, record);
	return record;
}

/**
 * @param {i32} record a typed array's
 * @param {i32} change how many more strict owners it has
 * @returns {void}
 */
function countOwners(record, change) {
	const owners = load32(record + RECORD_OWNERS) + change;
	store32(record + RECORD_OWNERS, owners);
	store32(record + RECORD_IS_OWNED, owners === 0 ? 1 : 0);
	if (owners === 0) store32(record + RECORD_PARENT, 0);
}

/**
 * Gives a buffer its bytes back before it hands them over.
 * @param {i64} buffer a buffer
 * @returns {boolean} whether strict code has no use of them
 */
function freeView(buffer) {
	const cell = low32(load64(low32(buffer) + OBJECT_DATA));
	const record = load32(cell + BUFFER_RECORD);
	if (record === 0) return true;
	if (
		load32(record + RECORD_OWNERS) !== 0 ||
		load32(record + RECORD_STATE) !== 0 ||
		load32(record + RECORD_WINDOWS) !== 0
	) {
		return false;
	}
	const bytes = load32(cell + BUFFER_LENGTH);
	const block = newBlock(bytes === 0 ? 1 : bytes);
	const address = load32(record + RECORD_ADDRESS);
	copyBytes(block, address + VIEW_HEADER, bytes);
	store32(cell + BUFFER_BYTES, block);
	store32(cell + BUFFER_RECORD, 0);
	forgetRecord(record);
	return true;
}

/**
 * Frees a typed array's record, and where strict code had it.
 * @param {i32} record the record
 * @returns {void}
 */
function forgetRecord(record) {
	const address = load32(record + RECORD_ADDRESS);
	let link = bucketOf(address);
	while (load32(link) !== record) link = load32(link) + RECORD_NEXT;
	store32(link, load32(record + RECORD_NEXT));
	store32(INSTANCE_COUNT, load32(INSTANCE_COUNT) - 1);
	release(record);
	release(address);
}

/**
 * @param {i32} what what is wrong with a typed array
 * @returns {void}
 */
function failView(what) {
	callHook(
		STRICT_VIEW,
		1,
		fromInt(what),
		undefinedValue(),
		undefinedValue(),
		undefinedValue()
	);
	trap();
}

/**
 * Gives strict code a copy of a typed array without a record, for a call.
 * @param {i64} value any value
 * @param {i32} kind the number of the kind strict code takes
 * @param {boolean} isTaken whether it takes it for good, which fails
 * @returns {i32} its record, `0` when it is no such typed array
 */
function lendView(value, kind, isTaken) {
	if (!isObject(value)) return 0;
	const view = low32(value);
	if (load32(view + OBJECT_CLASS) !== kind - VIEW_KINDS) return 0;
	if (isTaken) failView(IS_PART);
	const count = countView(view);
	const length = count < 0 ? 0 : count;
	const bytes = length << load32(view + VIEW_SHIFT);
	const block = newBlock(bytes + VIEW_HEADER);
	const before = newBlock(bytes + VIEW_HEADER);
	store32(block, length);
	if (bytes !== 0) {
		copyBytes(block + VIEW_HEADER, placeOf(view), bytes);
		copyBytes(before, block + VIEW_HEADER, bytes);
	}
	const record = addRecord(block, view, kind, -1);
	store32(record + RECORD_BUFFER, low32(load64(view + OBJECT_DATA)));
	store32(record + RECORD_OWNERS, 1);
	store32(record + RECORD_STATE, 1);
	const copy = newBlock(COPY_SIZE);
	store32(copy + COPY_NEXT, load32(COPIES));
	store32(copy + COPY_RECORD, record);
	store32(copy + COPY_BEFORE, before);
	store32(copy + COPY_COUNT, count);
	store32(COPIES, copy);
	return record;
}

/**
 * @param {i32} view a typed array
 * @returns {i32} where its first element is
 */
function placeOf(view) {
	return (
		load32(load32(view + VIEW_CELL) + BUFFER_BYTES) + load32(view + VIEW_OFFSET)
	);
}

/**
 * Writes what strict code changed in its copies to their buffers.
 * @param {i32} end the first copy to leave alone
 * @returns {boolean} whether each now is what its buffer holds, so nothing else wrote that
 */
function settleCopies(end) {
	let isSame = true;
	let copy = load32(COPIES);
	while (copy !== end) {
		const record = load32(copy + COPY_RECORD);
		const view = load32(record + RECORD_HANDLE);
		const own = load32(record + RECORD_ADDRESS);
		const count = load32(copy + COPY_COUNT);
		const before = load32(copy + COPY_BEFORE);
		if (countView(view) !== count) {
			isSame = false;
		} else if (count > 0) {
			const bytes = count << load32(view + VIEW_SHIFT);
			const cell = load32(view + VIEW_CELL);
			const canWrite = (flagsOf(cell) & IS_IMMUTABLE) === 0;
			const place = placeOf(view);
			for (let i = 0; i < bytes; i++) {
				const byte = load8(own + VIEW_HEADER + i);
				if (byte !== load8(before + i) && canWrite) store8(place + i, byte);
			}
		}
		copy = load32(copy + COPY_NEXT);
	}
	copy = load32(COPIES);
	while (copy !== end) {
		const record = load32(copy + COPY_RECORD);
		const view = load32(record + RECORD_HANDLE);
		const own = load32(record + RECORD_ADDRESS);
		const count = load32(copy + COPY_COUNT);
		if (count > 0 && countView(view) === count) {
			const bytes = count << load32(view + VIEW_SHIFT);
			const place = placeOf(view);
			for (let i = 0; i < bytes; i++) {
				if (load8(own + VIEW_HEADER + i) !== load8(place + i)) isSame = false;
			}
		}
		copy = load32(copy + COPY_NEXT);
	}
	return isSame;
}

/**
 * Called before strict code runs a dynamic function.
 * @returns {void}
 */
function pauseCopies() {
	const isSame = settleCopies(load32(PAUSED_COPIES));
	store32(PAUSED_COPIES, load32(COPIES));
	if (!isSame) failView(IS_CHANGED);
}

/**
 * Called once that function is done: what it wrote is strict code's too.
 * @param {i32} end what `PAUSED_COPIES` was before
 * @returns {void}
 */
function resumeCopies(end) {
	store32(PAUSED_COPIES, end);
	let copy = load32(COPIES);
	while (copy !== end) {
		const record = load32(copy + COPY_RECORD);
		const view = load32(record + RECORD_HANDLE);
		const count = load32(copy + COPY_COUNT);
		// One that lost elements meanwhile fails as strict code next stops.
		if (count > 0 && countView(view) === count) {
			const bytes = count << load32(view + VIEW_SHIFT);
			const place = placeOf(view);
			copyBytes(load32(record + RECORD_ADDRESS) + VIEW_HEADER, place, bytes);
			copyBytes(load32(copy + COPY_BEFORE), place, bytes);
		}
		copy = load32(copy + COPY_NEXT);
	}
}

/**
 * @returns {i32} the last copy made, for `endCopies`
 */
function lastCopy() {
	return load32(COPIES);
}

/**
 * Ends the copies made for a call.
 * @param {i32} end the last one before it
 * @returns {void}
 */
function endCopies(end) {
	if (load32(COPIES) === end) return;
	const isSame = settleCopies(end);
	let copy = load32(COPIES);
	while (copy !== end) {
		const next = load32(copy + COPY_NEXT);
		forgetRecord(load32(copy + COPY_RECORD));
		release(load32(copy + COPY_BEFORE));
		release(copy);
		copy = next;
	}
	store32(COPIES, end);
	if (!isSame) failView(IS_CHANGED);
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
 * @param {boolean} isMutable whether strict code may write it
 * @returns {i32} where it is, `0` when it is in use
 */
function lendInstance(handle, isMutable) {
	const record = recordOf(handle);
	return acquireInstance(record, isMutable)
		? load32(record + RECORD_ADDRESS)
		: 0;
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
 * @param {i32} address what strict code has
 * @param {i32} handle what dynamic code has it by
 * @param {i32} kind the number of its kind
 * @param {i32} holders where it counts its holders, a negative number when it does not
 * @returns {i32} a new record of it, that nothing owns
 */
function addRecord(address, handle, kind, holders) {
	if (load32(INSTANCE_COUNT) >= load32(INSTANCE_CAPACITY)) growInstances();
	const record = newBlock(RECORD_SIZE);
	fillBytes(record, 0, RECORD_SIZE);
	store32(record + RECORD_ADDRESS, address);
	store32(record + RECORD_HANDLE, handle);
	store32(record + RECORD_KIND, kind);
	store32(record + RECORD_HOLDERS, holders);
	linkRecord(record);
	store32(INSTANCE_COUNT, load32(INSTANCE_COUNT) + 1);
	return record;
}

/**
 * @param {i32} address a typed array of strict code's
 * @param {i32} kind the number of its kind
 * @returns {i32} a new one of dynamic code's that shows its bytes
 */
function viewAt(address, kind) {
	const view = low32(
		callHook(
			STRICT_VIEW,
			1,
			fromInt(kind - VIEW_KINDS),
			undefinedValue(),
			undefinedValue(),
			undefinedValue()
		)
	);
	const cell = load32(view + VIEW_CELL);
	const length = load32(address);
	const bytes = length << load32(view + VIEW_SHIFT);
	release(load32(cell + BUFFER_BYTES));
	store32(cell + BUFFER_BYTES, address + VIEW_HEADER);
	store32(cell + BUFFER_LENGTH, bytes);
	store32(view + VIEW_LENGTH, length);
	countBytes(bytes);
	return view;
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
		if (isGiven && kind >= VIEW_KINDS && kind < LIST_KINDS) {
			countOwners(known, -1);
		} else if (isGiven && holders >= 0) {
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
		return shownOf(known);
	}
	// Making one may collect: the instance it is read from stays until it is known.
	const top = kind >= VIEW_KINDS ? protectOwner(parent) : 0;
	if (kind >= LIST_KINDS) {
		const made = low32(
			callHook(
				STRICT_LIST,
				1,
				fromInt(kind - LIST_KINDS),
				undefinedValue(),
				undefinedValue(),
				undefinedValue()
			)
		);
		unprotect(top);
		const list = addRecord(address, made, kind, -1);
		store32(list + RECORD_IS_OWNED, isGiven ? 1 : 0);
		store32(list + RECORD_PARENT, isGiven ? 0 : parent);
		store32(list + RECORD_OFFSET, offset);
		store64(made + OBJECT_DATA, fromInt(list));
		return shownOf(list);
	}
	if (kind >= VIEW_KINDS) {
		const view = viewAt(address, kind);
		unprotect(top);
		const shown = addView(view, address, isGiven ? 0 : 1);
		if (holders !== -1) store32(shown + RECORD_HOLDERS, holders);
		store32(shown + RECORD_PARENT, isGiven ? 0 : parent);
		store32(shown + RECORD_OFFSET, offset);
		return pack(TAG_OBJECT, view);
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
	const record = addRecord(address, handle, kind, holders);
	store32(record + RECORD_IS_OWNED, isGiven || holders >= 0 ? 1 : 0);
	store32(record + RECORD_PARENT, isGiven ? 0 : parent);
	store32(record + RECORD_OFFSET, offset);
	store64(handle + OBJECT_DATA, fromInt(record));
	if (holders >= 0 && !isGiven) {
		store32(address + holders, load32(address + holders) + 1);
	}
	return pack(TAG_OBJECT, handle);
}

/**
 * @param {i32} record an instance's record, `0` for none
 * @returns {i32} what `unprotect` takes once it may be collected
 */
function protectOwner(record) {
	return protect(
		record === 0
			? undefinedValue()
			: pack(TAG_OBJECT, load32(record + RECORD_HANDLE))
	);
}

/**
 * @param {i32} record a record
 * @returns {i64} what dynamic code has for it: an array's handle holds the array that reads it
 */
function shownOf(record) {
	const handle = load32(record + RECORD_HANDLE);
	return load32(record + RECORD_KIND) >= LIST_KINDS
		? load64(load32(handle + OBJECT_SLOTS))
		: pack(TAG_OBJECT, handle);
}

/**
 * @param {i32} address where strict code has an array
 * @returns {i64} what dynamic code reads it by, `undefined` when it has nothing
 */
function shownAt(address) {
	const record = recordAt(address);
	return record === 0 ? undefinedValue() : shownOf(record);
}

/**
 * @param {i32} address where a closure's frame has which function it is
 * @returns {i32} its number, `0` for none yet
 */
function readMark(address) {
	return load32(address);
}

/**
 * @param {i32} address where a closure's frame has which function it is
 * @param {i32} mark its number
 * @returns {void}
 */
function writeMark(address, mark) {
	store32(address, mark);
}

/**
 * Has dynamic code own one count of a strict closure, until what it calls it by is gone.
 * @param {i64} handle what holds the function that calls it
 * @param {i32} address its frame
 * @param {i32} index its place in the table
 * @returns {void}
 */
function holdFunction(handle, address, index) {
	const record = addRecord(address, low32(handle), FUNCTION_KINDS + index, -1);
	store32(record + RECORD_IS_OWNED, 1);
	store64(low32(handle) + OBJECT_DATA, fromInt(record));
}

/**
 * @param {i64} handle an array's handle
 * @returns {i32} how many items it has
 */
function countItems(handle) {
	return load32(load32(recordIn(handle) + RECORD_ADDRESS) + LIST_LENGTH);
}

/**
 * Reads an item where strict code has it, whoever uses the array.
 * @param {i64} handle an array's handle
 * @param {i32} field the number its items' type has among the fields
 * @param {i32} index an item's place, less than its length
 * @returns {i64} the item
 */
function readItem(handle, field, index) {
	const address = load32(recordIn(handle) + RECORD_ADDRESS);
	const top = protect(handle);
	const item = readInstance(
		field,
		load32(address + LIST_DATA) + index * load32(address + LIST_SLOT),
		0
	);
	unprotect(top);
	return item;
}

/**
 * @param {i32} address where strict code has a record noting its fields' order
 * @param {i32} field the number of that
 * @param {i32} at `0` for how many it has, or a field's place from `1`
 * @returns {i32} that, or the field's rank, `0` for one the record has not
 */
function readOrder(address, field, at) {
	return load8(low32(readInstance(field, address, 0)) + at);
}

/**
 * @param {i32} address where strict code has a record noting its fields' order
 * @param {i32} field the number of that
 * @param {i32} at `0` for how many it has, or a field's place from `1`
 * @param {i32} rank what `readOrder` gives from here on
 * @returns {void}
 */
function writeOrder(address, field, at, rank) {
	store8(low32(readInstance(field, address, 0)) + at, rank);
}

/**
 * Asked before strict code frees an instance.
 * @param {i32} address the instance
 * @returns {boolean} whether it has a handle, which owns it from here on
 */
function keepInstance(address) {
	const record = recordAt(address);
	if (record === 0) return false;
	if (load32(record + RECORD_BUFFER) !== 0) {
		countOwners(record, -1);
		return true;
	}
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
	if (load32(record + RECORD_BUFFER) !== 0) {
		const cell = load32(load32(record + RECORD_HANDLE) + VIEW_CELL);
		if (isMutable && (flagsOf(cell) & IS_IMMUTABLE) !== 0) return false;
		// Its bytes stay while the call runs, whoever writes them.
		store32(record + RECORD_STATE, state + 1);
		return true;
	}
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
	if (load32(record + RECORD_BUFFER) !== 0) {
		const cell = load32(load32(record + RECORD_HANDLE) + VIEW_CELL);
		if ((flagsOf(cell) & IS_IMMUTABLE) !== 0) return false;
		countOwners(record, 1);
		return true;
	}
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
	} else if (load32(record + RECORD_BUFFER) !== 0) {
		if (holders === -1) countOwners(record, -1);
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
	const record = recordIn(value);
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
	countItems,
	endCopies,
	failField,
	freeView,
	giveInstance,
	handleOf,
	holdFunction,
	keepInstance,
	kindOf,
	lastCopy,
	lendInstance,
	lendView,
	openInstance,
	pauseCopies,
	readField,
	readItem,
	readMark,
	readOrder,
	recordOf,
	releaseInstance,
	resumeCopies,
	returnInstance,
	shownAt,
	takeInstance,
	writeField,
	writeMark,
	writeOrder
};
