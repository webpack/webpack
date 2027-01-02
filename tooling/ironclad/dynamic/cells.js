/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the dynamic mode's values are, and the collector that frees them. A
 * value is 64 bits: a number is its `f64`, anything else a NaN whose upper 16
 * bits are its tag. A tagged pointer names a cell, which starts with its kind,
 * its mark and its flags, and lies in a page of cells of one size: a new one
 * takes the next place of a free run there. Most collections look at young cells
 * alone, so whatever writes to a cell calls `touch`. They run only where compiled
 * code asks (`collect`), so no function here needs a root unless it calls the
 * program back.
 */

/** @import { f64, i32, i64 } from "../ironclad.d.ts" */

const { allocate, allocatePermanent, release } = require("../heap");
const {
	copyBytes,
	f64Bits,
	f64FromBits,
	fillBytes,
	growMemory,
	load16,
	load32,
	load64,
	load8,
	low32,
	memoryPages,
	store16,
	store32,
	store64,
	store8,
	trap
} = require("../memory");
const { stringFromNumber } = require("../numerals");
const {
	stringHash,
	stringLength,
	stringNew,
	stringRelease
} = require("../strings");
const { dropInstance } = require("./adapters");

// `DYNAMIC_STATE` of `heap.js` and `CHARACTERS` of `strings.js`.
const DYNAMIC_STATE = 352;
const CHARACTERS = 12;

// The tags, a value's upper 16 bits: every other pattern is a number.
const TAG_INTERNAL = 0x7ff1;
const TAG_BIGINT = 0x7ff2;
const TAG_BOOLEAN = 0x7ff3;
const TAG_EMPTY = 0x7ff4;
const TAG_SYMBOL = 0x7ff5;
const TAG_STRING = 0x7ff6;
const TAG_OBJECT = 0x7ff7;

// What a cell is.
const KIND_STRING = 1;
const KIND_SYMBOL = 2;
const KIND_BIGINT = 3;
const KIND_OBJECT = 4;
const KIND_SHAPE = 5;
const KIND_TABLE = 6;
const KIND_SCOPE = 7;
const KIND_ACCESSOR = 8;
const KIND_COLLECTION = 12;
// A regular expression's words, which hold no value: see `regexps.js`.
const KIND_PROGRAM = 20;
const KIND_BUFFER = 14;

// A cell's header: its kind, its mark, 16 flags, then the next cell of a list,
// for a shape and for a cell too large for a page.
const MARK = 1;
const FLAGS = 2;
const NEXT = 4;

// A string: its units as `strings.js` lays them out, `0` while it is a rope of
// two others; then the atom with its units, and what chains the atoms. Few units
// follow in the cell itself, whose count of references is then `LENT`.
const STRING_FLAT = 8;
const STRING_LENGTH = 12;
const STRING_LEFT = 16;
const STRING_RIGHT = 20;
const STRING_ATOM_NEXT = 24;
const STRING_INDEX = 28;
const STRING_SIZE = 32;
const LENT = -2;
const STRING_IS_ATOM = 1;
const STRING_IS_WIDE = 2;
// Known to go into JSON as it is: see `json.js`.
const STRING_IS_BARE = 4;
// Shorter than this, two strings are joined at once.
const ROPE_LIMIT = 24;
const MAXIMUM_LENGTH = 536870888;

// An object: see `objects.js`. The last two fields hold values, except for a function.
const OBJECT_SHAPE = 8;
const OBJECT_SLOTS = 12;
const OBJECT_SLOT_CAPACITY = 16;
const OBJECT_ELEMENTS = 20;
const OBJECT_ELEMENT_COUNT = 24;
const OBJECT_ELEMENT_CAPACITY = 28;
const OBJECT_CLASS = 32;
const OBJECT_ROOT_SHAPE = 36;
const OBJECT_DATA = 40;
const OBJECT_EXTRA = 48;
// Where the slots an object is made with are, or the elements of an array; when
// it needs more, they go to a block of their own.
const OBJECT_SIZE = 56;
const IS_CALLABLE = 2;

// What an object's properties are and which slot each one has.
const SHAPE_PROTOTYPE = 8;
const SHAPE_TABLE = 12;
const SHAPE_COUNT = 16;
const SHAPE_CHILD = 20;
const SHAPE_SIBLING = 24;
const SHAPE_SIZE = 32;

// The properties of one shape and those it grew from.
const TABLE_USED = 8;
const TABLE_CAPACITY = 12;
const TABLE_ENTRIES = 16;
const TABLE_BUCKETS = 20;
const TABLE_SIZE = 24;
const ENTRY_SIZE = 16;

// The variables of one scope that closures keep.
const SCOPE_PARENT = 8;
const SCOPE_COUNT = 12;
const SCOPE_SLOTS = 16;

const ACCESSOR_GETTER = 8;
const ACCESSOR_SETTER = 16;
const ACCESSOR_SIZE = 24;

// What a `Map` or a `Set` holds, in the order it was added: see `collections.js`.
// Its entries, then its buckets, are one block; a weak one keeps no key alive.
const COLLECTION_ENTRIES = 8;
const COLLECTION_CAPACITY = 12;
const COLLECTION_USED = 16;
const COLLECTION_LIVE = 20;
const COLLECTION_FIRST = 24;
const COLLECTION_ORDER = 28;
const COLLECTION_NEXT_WEAK = 32;
const COLLECTION_SIZE = 40;
const COLLECTION_IS_WEAK = 1;
// An entry: its key and value, the next one of its bucket, and its number.
const HELD_KEY = 0;
const HELD_VALUE = 8;
const HELD_NEXT = 16;
const HELD_ORDER = 20;
const HELD_SIZE = 24;

// What a buffer holds: its bytes, a block the cell owns, how many there are,
// `-1` once detached, and how many they may grow to, `-1` for a fixed length.
const BUFFER_BYTES = 8;
const BUFFER_LENGTH = 12;
const BUFFER_MAXIMUM = 16;
// The record of `instances.js` that a typed array shared with strict code has.
const BUFFER_RECORD = 20;
const BUFFER_SIZE = 24;
// What a view keeps past its first slots: its buffer's cell, its first byte
// there, how many elements it has, `-1` as many as there are, and their size's
// logarithm.
const VIEW_CELL = 88;
const VIEW_OFFSET = 92;
const VIEW_LENGTH = 96;
const VIEW_SHIFT = 100;
const VIEW_SIZE = 16;

const SYMBOL_DESCRIPTION = 8;
const SYMBOL_SIZE = 16;

// The collector's state, at fixed addresses compiled code reads too: whether a
// collection is due, then the stack of the values that compiled frames hold.
const COLLECT_DUE = DYNAMIC_STATE;
const STACK_TOP = DYNAMIC_STATE + 4;
const STACK_LIMIT = DYNAMIC_STATE + 8;
const STACK_BASE = DYNAMIC_STATE + 12;
const CELLS = DYNAMIC_STATE + 16;
const SHAPES = DYNAMIC_STATE + 20;
// The bytes allocated less the threshold, so that a collection is due past zero.
const BYTES_PAST = DYNAMIC_STATE + 24;
const THRESHOLD = DYNAMIC_STATE + 28;
// How many cells the last sweep freed.
const FREED_CELLS = DYNAMIC_STATE + 32;
const ROOTS = DYNAMIC_STATE + 36;
const CACHES = DYNAMIC_STATE + 40;
const ATOMS = DYNAMIC_STATE + 44;
const ATOM_CAPACITY = DYNAMIC_STATE + 48;
const ATOM_COUNT = DYNAMIC_STATE + 52;
const PENDING = DYNAMIC_STATE + 56;
const PENDING_COUNT = DYNAMIC_STATE + 60;
const PENDING_CAPACITY = DYNAMIC_STATE + 64;
const UNITS = DYNAMIC_STATE + 68;
// The built-ins the runtime itself reads, one value each: see `INTRINSICS` in `objects.js`.
const INTRINSICS = DYNAMIC_STATE + 72;
// What `objects.js` keeps between two of its calls.
const SCRATCH = DYNAMIC_STATE + 76;
// Raised by every change that may end a cached lookup through a prototype.
const EPOCH = DYNAMIC_STATE + 80;
// To collect at every so many chances, which finds a value nothing kept alive, and
// how many have passed since the last collection. `0` is not to.
const IS_STRESSED = DYNAMIC_STATE + 84;
const CHANCES = DYNAMIC_STATE + 152;
// The stack's limit as compiled functions see it: `0` while a collection is due,
// so that one test as they start finds either.
const ENTRY_LIMIT = DYNAMIC_STATE + 156;
// What a mark is in this round: a full collection takes the other one, so every
// old cell loses its own at once. A young cell has none.
const COLOR = DYNAMIC_STATE + 180;
// The cells that outlived a collection, then the shapes.
const OLD_CELLS = DYNAMIC_STATE + 184;
const OLD_SHAPES = DYNAMIC_STATE + 188;
// The old cells written since the last collection: see `touch`.
const REMEMBERED = DYNAMIC_STATE + 192;
// Where the next one goes, and the last place there: one put there again and again
// says that there were too many, and the next collection looks at all cells.
const REMEMBERED_NEXT = DYNAMIC_STATE + 196;
const REMEMBERED_END = DYNAMIC_STATE + 200;
// About how many bytes the old cells take, and with how many, or where the heap
// ends, the next collection is a full one.
const OLD_BYTES = DYNAMIC_STATE + 204;
const FULL_AT = DYNAMIC_STATE + 232;
const FULL_END = DYNAMIC_STATE + 236;
// Whether something a cache may name was freed.
const IS_STALE = DYNAMIC_STATE + 148;
// How much of the stack is there only for the large frames on it; `regexps.js` has 136.
const STACK_ROOM = DYNAMIC_STATE + 144;
// How many bytes frames may take.
const STACK_SIZE = DYNAMIC_STATE + 140;
// The weak collections a collection has reached, and how many have run.
const WEAK_COLLECTIONS = DYNAMIC_STATE + 128;
const COLLECTIONS_RUN = DYNAMIC_STATE + 132;
// Where a property of a shape was found, whatever the place that read it: see `objects.js`.
const LOOKUPS = DYNAMIC_STATE + 208;
// The epoch in which no prototype of an array was seen to have an element.
const PLAIN_EPOCH = DYNAMIC_STATE + 212;
// The epoch in which arrays were seen to iterate as they do unless a program
// changes that, then where the two functions that could change are.
const ITERATION_EPOCH = DYNAMIC_STATE + 216;
const ITERATION_METHOD = DYNAMIC_STATE + 220;
const ITERATION_NEXT = DYNAMIC_STATE + 224;
// The strings of small integers.
const NUMBERS = DYNAMIC_STATE + 228;

// The handles of strict classes' instances, by the instance's address: the
// buckets, how many there are, how many records are in them.
const INSTANCES = DYNAMIC_STATE + 160;
const INSTANCE_CAPACITY = DYNAMIC_STATE + 164;
const INSTANCE_COUNT = DYNAMIC_STATE + 168;
// How many strict functions dynamic code called are running, and how many
// instances are borrowed whose owner is not known.
const STRICT_DEPTH = DYNAMIC_STATE + 172;
const LOOSE_COUNT = DYNAMIC_STATE + 176;
// The typed arrays strict code has a copy of for a call, the last first, and the
// first of those whose strict function waits for a dynamic one: see `instances.js`.
const COPIES = DYNAMIC_STATE + 288;
const PAUSED_COPIES = DYNAMIC_STATE + 292;

// What is kept of a handle: see `instances.js`. The instance, the handle's cell,
// the class's number.
const RECORD_ADDRESS = 0;
const RECORD_HANDLE = 4;
const RECORD_KIND = 8;
// How many calls borrow it shared, `-1` for one that may write it.
const RECORD_STATE = 12;
// Whether the instance is dropped once the handle is gone.
const RECORD_IS_OWNED = 16;
// How many strict functions lend it to dynamic ones now.
const RECORD_WINDOWS = 20;
// What it borrows itself while it is borrowed.
const RECORD_HELD = 24;
// The record of the instance whose field it was read from, and that field's place.
const RECORD_PARENT = 28;
const RECORD_OFFSET = 32;
const RECORD_NEXT = 36;
const RECORD_HOLDERS = 40;
// For a typed array, its buffer, and how many owners strict code has for it.
const RECORD_BUFFER = 44;
const RECORD_OWNERS = 48;
const RECORD_SIZE = 56;

// What `json.js` keeps between its functions, eight words.
const JSON_STATE = DYNAMIC_STATE + 240;
// The place in the table of what runs the functions made from strings.
const INTERPRETER = DYNAMIC_STATE + 272;
// The place there of what a function of another realm is called through.
const CROSSING = DYNAMIC_STATE + 276;
// The first realm's table of intrinsics, and whether another one's code runs.
const HOME_REALM = DYNAMIC_STATE + 280;
const IS_ABROAD = DYNAMIC_STATE + 284;
// What `findMethod` found last when it is the likely one, else the hole.
const LIKELY_METHOD = DYNAMIC_STATE + 96;

// The table with, at as many bytes as cells of a size take: where the next one
// goes and where the free run it is in ends, then the pages of that size, and the
// one whose runs come after it, `0` for a page not used yet.
const BINS = DYNAMIC_STATE + 88;
const BIN_LIMIT = 4;
const BIN_PAGES = 8;
const BIN_PAGE = 12;
const CELL_STEP = 16;
const MOST_CELL = 512;
// The pages without a cell.
const EMPTY_PAGES = DYNAMIC_STATE + 92;
// A page: the next one, its cells' size, its first free run, where its cells
// end, whether one was taken since the last collection, and how many are old.
const PAGE_CELL = 4;
const PAGE_RUNS = 8;
const PAGE_END = 12;
const PAGE_IS_USED = 16;
const PAGE_OLD = 20;
const PAGE_CELLS = 32;
const PAGE_BYTES = 32768;
// A free run: a word of no kind, then the next run and where this one ends.
const RUN_NEXT = 8;
const RUN_END = 12;

const INTRINSIC_COUNT = 512;
// Compiled frames take up to three times as much of the engine's own stack, of
// which there is this much where the host tells nothing else: see `useStack`.
const STACK_BYTES = 327680;
// An empty value on the stack with this much and more stands for so many bytes
// past it, which only say how much of the engine's stack the runtime takes.
const GAP = 16;
// One that says what a call is told of is past it: its function, where its
// arguments are, how many, and what it was called on. See `findCall`.
const CALL_RECORD = 8;
// A large frame of `interpreter.js` takes no more of the engine's own, so what
// it is past this comes from here instead.
const LARGE_FRAME = 4096;
const MOST_ROOM = 1048576;
// What stays past the limit, for the error that says it is reached.
const STACK_RESERVE = 65536;
// 64 bytes of `objects.js`, the 85 doubles of `math.js`, 24 bytes of `unicode.js`.
const SCRATCH_BYTES = 768;
// What is allocated between two collections, from the least of it to the most as
// the old cells grow, and the least of those that makes one a full one.
const YOUNG_BYTES = 4194304;
const MOST_YOUNG = 67108864;
const LEAST_OLD = 4194304;
const FIRST_REMEMBERED = 4096;
const MOST_BYTES = 2000000000;
// Under stress, every so many collections is a full one.
const STRESSED_ROUND = 16;
// Of `objects.js`: a shape one object has to itself, one a cache names, and a class.
const IS_DICTIONARY = 1;
const IS_CACHED = 2;
const IS_CLASS = 128;
const IS_NOTED = 2048;
// 1024 places of 16 bytes.
const LOOKUP_BYTES = 16384;
const NUMBER_COUNT = 1024;
// The heap's first word, where it ends, and a page of memory: see `heap.js`.
const HEAP_END = 0;
const PAGE = 65536;

/**
 * @param {i32} tag a tag
 * @param {i32} payload its low 32 bits
 * @returns {i64} the value
 */
function pack(tag, payload) {
	return (BigInt(tag) << BigInt(48)) | (BigInt(payload) & BigInt(4294967295));
}

/**
 * @param {i64} value a value
 * @returns {i32} its tag, meaningful when it is no number
 */
function tagOf(value) {
	return low32(value >> BigInt(48)) & 0xffff;
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is a number
 */
function isNumber(value) {
	const tag = tagOf(value);
	return tag < TAG_INTERNAL || tag > TAG_OBJECT;
}

/**
 * @param {f64} value a number
 * @returns {i64} it as a value; every NaN is the one no tag looks like
 */
function fromNumber(value) {
	return value !== value ? pack(0x7ff8, 0) : f64Bits(value);
}

/**
 * @param {i32} value an integer
 * @returns {i64} it as a value
 */
function fromInt(value) {
	return f64Bits(value);
}

/**
 * @param {i64} value a number's value
 * @returns {f64} the number
 */
function numberOf(value) {
	return f64FromBits(value);
}

/**
 * @param {boolean} value a boolean
 * @returns {i64} it as a value
 */
function fromBoolean(value) {
	return pack(TAG_BOOLEAN, value ? 1 : 0);
}

/**
 * @returns {i64} `undefined`
 */
function undefinedValue() {
	return pack(TAG_EMPTY, 1);
}

/**
 * @returns {i64} `null`
 */
function nullValue() {
	return pack(TAG_EMPTY, 2);
}

/**
 * @returns {i64} what an array's hole and a variable not yet initialized hold
 */
function holeValue() {
	return pack(TAG_EMPTY, 3);
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is a string
 */
function isString(value) {
	return tagOf(value) === TAG_STRING;
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is a symbol
 */
function isSymbol(value) {
	return tagOf(value) === TAG_SYMBOL;
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is an object, a function included
 */
function isObject(value) {
	return tagOf(value) === TAG_OBJECT;
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is `undefined` or `null`
 */
function isNullish(value) {
	return value === undefinedValue() || value === nullValue();
}

/**
 * Says how much room the engine's own stack has, before anything else here runs.
 * @param {i32} bytes how many bytes frames may take
 * @returns {void}
 */
function useStack(bytes) {
	store32(STACK_SIZE, bytes);
}

/**
 * Sets up the collector's state, before anything else here runs.
 * @returns {void}
 */
function startCells() {
	if (load32(STACK_SIZE) === 0) store32(STACK_SIZE, STACK_BYTES);
	const size = load32(STACK_SIZE);
	const stack = allocatePermanent(size + MOST_ROOM + STACK_RESERVE);
	const atoms = allocatePermanent(1024 * 4);
	const units = allocatePermanent(256 * 8);
	const scratch = allocatePermanent(SCRATCH_BYTES);
	const lookups = allocatePermanent(LOOKUP_BYTES);
	const numbers = allocatePermanent(NUMBER_COUNT * 8);
	const bins = allocatePermanent(MOST_CELL + CELL_STEP);
	if (numbers === 0 || bins === 0) trap();
	clearWords(bins, MOST_CELL + CELL_STEP);
	store32(BINS, bins);
	store32(STACK_BASE, stack);
	store32(STACK_TOP, stack);
	store32(STACK_LIMIT, stack + size);
	armEntries();
	for (let i = 0; i < 1024; i++) store32(atoms + i * 4, 0);
	store32(ATOMS, atoms);
	store32(ATOM_CAPACITY, 1024);
	for (let i = 0; i < 256; i++) store64(units + i * 8, BigInt(0));
	store32(UNITS, units);
	clearWords(scratch, SCRATCH_BYTES);
	store32(SCRATCH, scratch);
	// The value `getOwn` found, which may be made for it: see `found`.
	addRoots(scratch, 1);
	clearWords(lookups, LOOKUP_BYTES);
	store32(LOOKUPS, lookups);
	addCaches(lookups, LOOKUP_BYTES);
	store32(COLOR, 1);
	makeRemembered(FIRST_REMEMBERED);
	store32(FULL_AT, LEAST_OLD);
	store32(FULL_END, LEAST_OLD * 2);
	store32(THRESHOLD, YOUNG_BYTES);
	store32(BYTES_PAST, -YOUNG_BYTES);
	store32(EPOCH, 1);
	makeRoom(YOUNG_BYTES);
	addRoots(units, 256);
	clearWords(numbers, NUMBER_COUNT * 8);
	store32(NUMBERS, numbers);
	addRoots(numbers, NUMBER_COUNT);
	newIntrinsics();
	store32(HOME_REALM, load32(INTRINSICS));
	store32(CROSSING, -1);
}

/**
 * Makes the list of the old cells written, in place of another that is empty.
 * @param {i32} count how many fit
 * @returns {void}
 */
function makeRemembered(count) {
	const block = allocate(count * 4 + 4);
	if (block === 0) trap();
	store32(REMEMBERED, block);
	store32(REMEMBERED_NEXT, block);
	store32(REMEMBERED_END, block + count * 4);
}

/**
 * Starts a realm: from here on, the intrinsics are its own.
 * @returns {void}
 */
function newIntrinsics() {
	const intrinsics = allocatePermanent(INTRINSIC_COUNT * 8);
	if (intrinsics === 0) trap();
	for (let i = 0; i < INTRINSIC_COUNT; i++) {
		store64(intrinsics + i * 8, undefinedValue());
	}
	store32(INTRINSICS, intrinsics);
	addRoots(intrinsics, INTRINSIC_COUNT);
}

/**
 * Moves the stack's limit by its reserve, for what must run once it is reached.
 * @param {boolean} isOpen whether the reserve may be used
 * @returns {void}
 */
function openReserve(isOpen) {
	store32(
		STACK_LIMIT,
		load32(STACK_BASE) +
			load32(STACK_SIZE) +
			load32(STACK_ROOM) +
			(isOpen ? STACK_RESERVE - 4096 : 0)
	);
	armEntries();
}

/**
 * Has the functions that start look for what is due, or not.
 * @returns {void}
 */
function armEntries() {
	store32(ENTRY_LIMIT, load32(COLLECT_DUE) === 0 ? load32(STACK_LIMIT) : 0);
}

/**
 * Moves the stack's limit by what a frame takes past the usual.
 * @param {i32} size how many bytes the frame takes
 * @param {boolean} isEntered whether it is put there, or gone
 * @returns {boolean} whether there was room for it
 */
function takeRoom(size, isEntered) {
	if (size <= LARGE_FRAME) return true;
	const room = isEntered ? size - LARGE_FRAME : LARGE_FRAME - size;
	const taken = load32(STACK_ROOM) + room;
	if (taken > MOST_ROOM) return false;
	store32(STACK_ROOM, taken);
	store32(STACK_LIMIT, load32(STACK_LIMIT) + room);
	armEntries();
	return true;
}

/**
 * Moves the stack's limit while what reads source text runs, whose frames are
 * known to take less of the engine's own than others may.
 * @returns {i32} how far, for `narrowStack`
 */
function widenStack() {
	const left = load32(STACK_LIMIT) - load32(STACK_TOP);
	const room = left > 0 ? (left >> 7) * 21 : 0;
	const taken = load32(STACK_ROOM) + room;
	if (taken > MOST_ROOM) return 0;
	store32(STACK_ROOM, taken);
	store32(STACK_LIMIT, load32(STACK_LIMIT) + room);
	armEntries();
	return room;
}

/**
 * @param {i32} room what `widenStack` gave
 * @returns {void}
 */
function narrowStack(room) {
	store32(STACK_ROOM, load32(STACK_ROOM) - room);
	store32(STACK_LIMIT, load32(STACK_LIMIT) - room);
	armEntries();
}

/**
 * Values at a fixed place, live as long as the program is.
 * @param {i32} start where they are
 * @param {i32} count how many
 * @returns {void}
 */
function addRoots(start, count) {
	addRange(ROOTS, start, count);
}

/**
 * The inline caches of a program, cleared by each collection, as a shape's
 * address may name another one after it.
 * @param {i32} start where they are
 * @param {i32} bytes how many bytes they take
 * @returns {void}
 */
function addCaches(start, bytes) {
	addRange(CACHES, start, bytes);
}

/**
 * @param {i32} list where the list of ranges starts
 * @param {i32} start where the range starts
 * @param {i32} count how much it holds
 * @returns {void}
 */
function addRange(list, start, count) {
	const range = allocatePermanent(12);
	if (range === 0) trap();
	store32(range, start);
	store32(range + 4, count);
	store32(range + 8, load32(list));
	store32(list, range);
}

/**
 * @param {i32} block where a block starts
 * @param {i32} bytes how many bytes to clear, a multiple of 8
 * @returns {void}
 */
function clearWords(block, bytes) {
	for (let at = 0; at < bytes; at += 8) store64(block + at, BigInt(0));
}

/**
 * Bytes a cell holds outside itself, which make a collection due sooner.
 * @param {i32} bytes how many
 * @returns {void}
 */
function countBytes(bytes) {
	const past = load32(BYTES_PAST) + bytes;
	store32(BYTES_PAST, past);
	if (past > 0) {
		store32(COLLECT_DUE, 1);
		store32(ENTRY_LIMIT, 0);
	}
}

/**
 * A block a cell owns, freed with it.
 * @param {i32} bytes how many bytes
 * @returns {i32} the block, its bytes not yet written
 */
function newBlock(bytes) {
	const block = allocate(bytes < 1 ? 1 : bytes);
	if (block === 0) trap();
	countBytes(bytes);
	return block;
}

/**
 * @param {i32} kind what the cell is, no shape
 * @param {i32} size how many bytes it takes, a multiple of 8
 * @returns {i32} the cell, zero past its header
 */
function newCell(kind, size) {
	const bytes = (size + CELL_STEP - 1) & -CELL_STEP;
	if (bytes > MOST_CELL) return newListed(kind, bytes, CELLS);
	const bin = load32(BINS) + bytes;
	const cell = load32(bin);
	const end = cell + bytes;
	if (end > load32(bin + BIN_LIMIT)) return newInRun(kind, bytes);
	store32(bin, end);
	store32(cell, kind);
	return cell;
}

/**
 * A cell in a block of its own, found through a list.
 * @param {i32} kind what the cell is
 * @param {i32} size how many bytes it takes, a multiple of 8
 * @param {i32} list where the list starts
 * @returns {i32} the cell, zero past its header
 */
function newListed(kind, size, list) {
	const cell = newBlock(size);
	clearWords(cell, size);
	store32(cell, kind);
	store32(cell + NEXT, load32(list));
	store32(list, cell);
	return cell;
}

/**
 * `newCell` where the free run the last one was in has ended.
 * @param {i32} kind what the cell is
 * @param {i32} bytes how many bytes it takes
 * @returns {i32} the cell, zero past its header
 */
function newInRun(kind, bytes) {
	const bin = load32(BINS) + bytes;
	let page = load32(bin + BIN_PAGE);
	while (page !== 0 && load32(page + PAGE_RUNS) === 0) page = load32(page);
	let run = 0;
	let end = 0;
	if (page === 0) {
		page = newPage(bytes);
		run = page + PAGE_CELLS;
		end = load32(page + PAGE_END);
	} else {
		run = load32(page + PAGE_RUNS);
		end = load32(run + RUN_END);
		store32(page + PAGE_RUNS, load32(run + RUN_NEXT));
		store32(bin + BIN_PAGE, page);
	}
	if (load32(IS_STRESSED) !== 0 && end > run + bytes) {
		// One cell a run, so that each is counted.
		const rest = run + bytes;
		// A page just taken holds what it did before.
		fillBytes(rest, 0, end - rest);
		store32(rest + RUN_NEXT, load32(page + PAGE_RUNS));
		store32(rest + RUN_END, end);
		store32(page + PAGE_RUNS, rest);
		store32(bin + BIN_PAGE, page);
		end = rest;
	}
	store32(page + PAGE_IS_USED, 1);
	const free = end - run;
	if (free > 256) fillBytes(run, 0, free);
	else clearWords(run, free);
	countBytes(free);
	store32(bin, run + bytes);
	store32(bin + BIN_LIMIT, end);
	store32(run, kind);
	return run;
}

/**
 * @param {i32} bytes the size of its cells
 * @returns {i32} a page of them, in front of the others, which have no place left
 */
function newPage(bytes) {
	let page = load32(EMPTY_PAGES);
	if (page !== 0) {
		store32(EMPTY_PAGES, load32(page));
	} else {
		page = allocatePermanent(PAGE_BYTES);
		if (page === 0) trap();
	}
	const bin = load32(BINS) + bytes;
	const cells = page + PAGE_CELLS;
	const count = ((PAGE_BYTES - PAGE_CELLS) / bytes) | 0;
	store32(page, load32(bin + BIN_PAGES));
	store32(page + PAGE_CELL, bytes);
	store32(page + PAGE_RUNS, 0);
	store32(page + PAGE_END, cells + count * bytes);
	store32(page + PAGE_OLD, 0);
	store32(bin + BIN_PAGES, page);
	store32(bin + BIN_PAGE, 0);
	return page;
}

/**
 * @param {i32} cell a cell
 * @returns {i32} its flags
 */
function flagsOf(cell) {
	return load16(cell + FLAGS);
}

/**
 * @param {i32} cell a cell
 * @param {i32} flags the flags to set
 * @returns {void}
 */
function addFlags(cell, flags) {
	store16(cell + FLAGS, load16(cell + FLAGS) | flags);
}

/**
 * @param {i32} cell a cell
 * @param {i32} flags the flags to take away
 * @returns {void}
 */
function removeFlags(cell, flags) {
	store16(cell + FLAGS, load16(cell + FLAGS) & ~flags);
}

/**
 * @param {i32} parent the scope around it, `0` for none
 * @param {i32} count how many variables it holds
 * @param {i64} initial what each one starts as
 * @returns {i32} a new scope
 */
function newScope(parent, count, initial) {
	const scope = newCell(KIND_SCOPE, SCOPE_SLOTS + count * 8);
	store32(scope + SCOPE_PARENT, parent);
	store32(scope + SCOPE_COUNT, count);
	for (let i = 0; i < count; i++) {
		store64(scope + SCOPE_SLOTS + i * 8, initial);
	}
	return scope;
}

/**
 * The scope of a loop's next iteration, with what the last one left.
 * @param {i32} scope a scope
 * @returns {i32} a copy of it
 */
function copyScope(scope) {
	const count = load32(scope + SCOPE_COUNT);
	const copy = newCell(KIND_SCOPE, SCOPE_SLOTS + count * 8);
	copyBytes(copy + 8, scope + 8, SCOPE_SLOTS - 8 + count * 8);
	return copy;
}

/**
 * @param {i64} description its description, `undefined` for none
 * @returns {i64} a new symbol
 */
function newSymbol(description) {
	const cell = newCell(KIND_SYMBOL, SYMBOL_SIZE);
	store64(cell + SYMBOL_DESCRIPTION, description);
	return pack(TAG_SYMBOL, cell);
}

/**
 * @param {i64} symbol a symbol
 * @returns {i64} its description
 */
function symbolDescription(symbol) {
	return load64(low32(symbol) + SYMBOL_DESCRIPTION);
}

/**
 * @param {i32} length how many units
 * @param {i32} width bytes per unit, 1 or 2
 * @returns {i32} a string of `strings.js`, its units not yet written, only for `fromText`
 */
function newText(length, width) {
	const bytes = CHARACTERS + length * width;
	if (bytes > MOST_CELL - STRING_SIZE) return stringNew(length, width);
	const cell = newCell(KIND_STRING, STRING_SIZE + bytes);
	const text = cell + STRING_SIZE;
	store32(cell + STRING_FLAT, text);
	store32(cell + STRING_LENGTH, length);
	if (width === 2) addFlags(cell, STRING_IS_WIDE);
	store32(text, LENT);
	store32(text + 4, length);
	store32(text + 8, width);
	return text;
}

/**
 * @param {i32} text a string of `strings.js`, whose reference this takes
 * @returns {i64} it as a value
 */
function fromText(text) {
	if (load32(text) === LENT) return pack(TAG_STRING, text - STRING_SIZE);
	const cell = newCell(KIND_STRING, STRING_SIZE);
	store32(cell + STRING_FLAT, text);
	const length = stringLength(text);
	store32(cell + STRING_LENGTH, length);
	if (load8(text + 8) === 2) addFlags(cell, STRING_IS_WIDE);
	countBytes(length * load8(text + 8));
	return pack(TAG_STRING, cell);
}

/**
 * @param {i32} unit a code unit
 * @returns {i64} a string of it, made once for a one-byte unit
 */
function fromUnit(unit) {
	if (unit < 256) {
		const at = load32(UNITS) + unit * 8;
		const known = load64(at);
		if (known !== BigInt(0)) return known;
		const text = newText(1, 1);
		store8(text + CHARACTERS, unit);
		const made = intern(fromText(text));
		store64(at, made);
		return made;
	}
	const text = newText(1, 2);
	store16(text + CHARACTERS, unit);
	return fromText(text);
}

/**
 * @param {i32} value an integer, not negative
 * @returns {i64} it written in base ten, made once for a small one
 */
function fromWhole(value) {
	if (value < 10) return fromUnit(48 + value);
	const known = load32(NUMBERS) + value * 8;
	if (value < NUMBER_COUNT && load64(known) !== BigInt(0)) return load64(known);
	let length = 2;
	for (let least = 100; length < 10 && value >= least; least *= 10) length++;
	const text = newText(length, 1);
	let rest = value;
	for (let at = length - 1; at >= 0; at--) {
		// A tenth of it, as the reciprocal of ten times 2^35 gives.
		const next = low32((BigInt(rest) * BigInt(3435973837)) >> BigInt(35));
		store8(text + CHARACTERS + at, 48 + rest - next * 10);
		rest = next;
	}
	const made = fromText(text);
	if (value < NUMBER_COUNT) store64(known, made);
	return made;
}

/**
 * @param {f64} value a number
 * @returns {i64} it as `ToString` writes it
 */
function textOfNumber(value) {
	const whole = value | 0;
	return whole === value && whole >= 0
		? fromWhole(whole)
		: fromText(stringFromNumber(value));
}

/**
 * @param {i64} first a big integer of `bigints.js`
 * @param {i64} second another
 * @returns {boolean} whether they are the same integer
 */
function sameBigInt(first, second) {
	const left = low32(first);
	const right = low32(second);
	const count = load32(left + 8);
	if (count !== load32(right + 8) || flagsOf(left) !== flagsOf(right)) {
		return false;
	}
	for (let i = 0; i < count; i++) {
		if (load32(left + 12 + i * 4) !== load32(right + 12 + i * 4)) return false;
	}
	return true;
}

/**
 * @param {i64} value a string's value
 * @returns {i32} how many units it has
 */
function lengthOf(value) {
	return load32(low32(value) + STRING_LENGTH);
}

/**
 * Copies bytes, words at a time as most are few.
 * @param {i32} to where they go
 * @param {i32} from where they are
 * @param {i32} count how many
 * @returns {void}
 */
function copyFew(to, from, count) {
	if (count < 8) {
		for (let i = 0; i < count; i++) store8(to + i, load8(from + i));
		return;
	}
	if (count > 256) {
		copyBytes(to, from, count);
		return;
	}
	const last = count - 8;
	for (let i = 0; i < last; i += 8) store64(to + i, load64(from + i));
	store64(to + last, load64(from + last));
}

/**
 * @param {i32} target a string of `strings.js` being written
 * @param {i32} at the unit to write from
 * @param {i32} text the string to copy there, no wider
 * @returns {void}
 */
function writeText(target, at, text) {
	const length = stringLength(text);
	if (load8(target + 8) === load8(text + 8)) {
		const width = load8(text + 8);
		copyFew(
			target + CHARACTERS + at * width,
			text + CHARACTERS,
			length * width
		);
		return;
	}
	for (let i = 0; i < length; i++) {
		store16(target + CHARACTERS + (at + i) * 2, load8(text + CHARACTERS + i));
	}
}

/**
 * @param {i32} value a word to keep on the pending list
 * @returns {void}
 */
function pushPending(value) {
	const count = load32(PENDING_COUNT);
	const capacity = load32(PENDING_CAPACITY);
	if (count === capacity) {
		const grown = capacity === 0 ? 256 : capacity * 2;
		const block = allocate(grown * 4);
		if (block === 0) trap();
		const old = load32(PENDING);
		if (old !== 0) {
			copyBytes(block, old, count * 4);
			release(old);
		}
		store32(PENDING, block);
		store32(PENDING_CAPACITY, grown);
	}
	store32(load32(PENDING) + count * 4, value);
	store32(PENDING_COUNT, count + 1);
}

/**
 * @returns {i32} the word last kept, taken off the list
 */
function popPending() {
	const count = load32(PENDING_COUNT) - 1;
	store32(PENDING_COUNT, count);
	return load32(load32(PENDING) + count * 4);
}

/**
 * Joins a rope's strings, from its end, as most ropes grow to the left.
 * @param {i32} rope a string that is a rope
 * @returns {i32} its units, which it keeps
 */
function flatten(rope) {
	const length = load32(rope + STRING_LENGTH);
	const wide = (flagsOf(rope) & STRING_IS_WIDE) !== 0;
	const text = stringNew(length, wide ? 2 : 1);
	const from = load32(PENDING_COUNT);
	let end = length;
	pushPending(rope);
	while (load32(PENDING_COUNT) > from) {
		const cell = popPending();
		const flat = load32(cell + STRING_FLAT);
		if (flat === 0) {
			pushPending(load32(cell + STRING_LEFT));
			pushPending(load32(cell + STRING_RIGHT));
		} else {
			end -= stringLength(flat);
			writeText(text, end, flat);
		}
	}
	store32(rope + STRING_FLAT, text);
	store32(rope + STRING_LEFT, 0);
	store32(rope + STRING_RIGHT, 0);
	countBytes(length);
	return text;
}

/**
 * @param {i64} value a string's value
 * @returns {i32} its units, as `strings.js` lays them out; borrowed
 */
function textOf(value) {
	const cell = low32(value);
	const flat = load32(cell + STRING_FLAT);
	return flat === 0 ? flatten(cell) : flat;
}

/**
 * `textOf` for strict code, which may keep a reference to it past its cell.
 * @param {i64} value a string's value
 * @returns {i32} its units, in a block of their own
 */
function countedTextOf(value) {
	const lent = textOf(value);
	if (load32(lent) !== LENT) return lent;
	const length = stringLength(lent);
	const text = stringNew(length, load8(lent + 8));
	copyBytes(text + 8, lent + 8, 4 + length * load8(lent + 8));
	store32(low32(value) + STRING_FLAT, text);
	countBytes(length);
	return text;
}

/**
 * @param {i64} left a string's value
 * @param {i64} right another
 * @returns {i64} both joined, a rope when long; `undefined` when no string is that long
 */
function concat(left, right) {
	const first = low32(left);
	const second = low32(right);
	const firstLength = load32(first + STRING_LENGTH);
	const secondLength = load32(second + STRING_LENGTH);
	if (firstLength === 0) return right;
	if (secondLength === 0) return left;
	const length = firstLength + secondLength;
	if (length > MAXIMUM_LENGTH) return undefinedValue();
	const wide = (flagsOf(first) | flagsOf(second)) & STRING_IS_WIDE;
	if (length < ROPE_LIMIT) {
		const text = newText(length, wide === 0 ? 1 : 2);
		writeText(text, 0, textOf(left));
		writeText(text, firstLength, textOf(right));
		return fromText(text);
	}
	const cell = newCell(KIND_STRING, STRING_SIZE);
	addFlags(cell, wide);
	store32(cell + STRING_LENGTH, length);
	store32(cell + STRING_LEFT, first);
	store32(cell + STRING_RIGHT, second);
	return pack(TAG_STRING, cell);
}

/**
 * @param {i32} first a string of `strings.js`
 * @param {i32} second another
 * @returns {boolean} whether they have the same units, whatever their width
 */
function sameText(first, second) {
	const length = stringLength(first);
	if (length !== stringLength(second)) return false;
	const width = load8(first + 8);
	if (width === load8(second + 8)) {
		const bytes = length * width;
		let at = 0;
		while (at + 8 <= bytes) {
			if (
				load64(first + CHARACTERS + at) !== load64(second + CHARACTERS + at)
			) {
				return false;
			}
			at += 8;
		}
		while (at < bytes) {
			if (load8(first + CHARACTERS + at) !== load8(second + CHARACTERS + at)) {
				return false;
			}
			at++;
		}
		return true;
	}
	const narrow = width === 1 ? first : second;
	const wide = width === 1 ? second : first;
	for (let i = 0; i < length; i++) {
		if (load8(narrow + CHARACTERS + i) !== load16(wide + CHARACTERS + i * 2)) {
			return false;
		}
	}
	return true;
}

/**
 * The one string cell with these units, by which properties are named.
 * @param {i64} value a string's value
 * @returns {i64} its atom's value
 */
function intern(value) {
	const cell = low32(value);
	if ((flagsOf(cell) & STRING_IS_ATOM) !== 0) return value;
	const text = textOf(value);
	const known = load32(cell + STRING_LEFT);
	if (known !== 0) return pack(TAG_STRING, known);
	if (load32(ATOM_COUNT) > load32(ATOM_CAPACITY)) growAtoms();
	const hash = stringHash(text);
	const bucket = load32(ATOMS) + (hash & (load32(ATOM_CAPACITY) - 1)) * 4;
	for (
		let atom = load32(bucket);
		atom !== 0;
		atom = load32(atom + STRING_ATOM_NEXT)
	) {
		if (sameText(load32(atom + STRING_FLAT), text)) {
			touch(cell);
			store32(cell + STRING_LEFT, atom);
			return pack(TAG_STRING, atom);
		}
	}
	addFlags(cell, STRING_IS_ATOM);
	store32(cell + STRING_ATOM_NEXT, load32(bucket));
	store32(bucket, cell);
	store32(ATOM_COUNT, load32(ATOM_COUNT) + 1);
	store32(cell + STRING_INDEX, indexOfText(text));
	return value;
}

/**
 * `intern` of units not yet a value.
 * @param {i32} text a string of `strings.js`, whose reference this takes
 * @returns {i64} the atom with its units
 */
function internText(text) {
	let atom = load32(
		load32(ATOMS) + (stringHash(text) & (load32(ATOM_CAPACITY) - 1)) * 4
	);
	while (atom !== 0) {
		if (sameText(load32(atom + STRING_FLAT), text)) {
			stringRelease(text);
			return pack(TAG_STRING, atom);
		}
		atom = load32(atom + STRING_ATOM_NEXT);
	}
	return intern(fromText(text));
}

/**
 * @returns {void}
 */
function growAtoms() {
	const old = load32(ATOMS);
	const oldCapacity = load32(ATOM_CAPACITY);
	const capacity = oldCapacity * 2;
	const atoms = allocatePermanent(capacity * 4);
	if (atoms === 0) trap();
	for (let i = 0; i < capacity; i++) store32(atoms + i * 4, 0);
	for (let i = 0; i < oldCapacity; i++) {
		let atom = load32(old + i * 4);
		while (atom !== 0) {
			const next = load32(atom + STRING_ATOM_NEXT);
			const bucket =
				atoms + (stringHash(load32(atom + STRING_FLAT)) & (capacity - 1)) * 4;
			store32(atom + STRING_ATOM_NEXT, load32(bucket));
			store32(bucket, atom);
			atom = next;
		}
	}
	store32(ATOMS, atoms);
	store32(ATOM_CAPACITY, capacity);
}

/**
 * @param {i32} text a string of `strings.js`
 * @returns {i32} the array index it writes, `-1` for none; those past 2^31 have
 * their upper bit set, so `-1` stays free: 4294967295 is no array index
 */
function indexOfText(text) {
	const length = stringLength(text);
	if (length === 0 || length > 10 || load8(text + 8) !== 1) return -1;
	const first = load8(text + CHARACTERS);
	if (first === 48 && length > 1) return -1;
	/** @type {f64} */
	let index = 0;
	for (let i = 0; i < length; i++) {
		const digit = load8(text + CHARACTERS + i) - 48;
		if (digit < 0 || digit > 9) return -1;
		index = index * 10 + digit;
		if (index > 4294967294) return -1;
	}
	return index | 0;
}

/**
 * @param {i32} cell a cell, or `0` for none
 * @returns {void}
 */
function markCell(cell) {
	const color = load32(COLOR);
	if (cell === 0 || load8(cell + MARK) === color) return;
	store8(cell + MARK, color);
	pushPending(cell);
}

/**
 * @param {i32} cell a cell
 * @returns {boolean} whether this collection has reached it, or left it alone as an old one
 */
function isMarked(cell) {
	return load8(cell + MARK) === load32(COLOR);
}

/**
 * Called with every cell that is given a value or another cell to hold, before
 * anything can collect: an old one is looked through again by the next
 * collection, which else would free a young cell only it holds.
 * @param {i32} cell the cell
 * @returns {void}
 */
function touch(cell) {
	if (load8(cell + MARK) !== 0) remember(cell);
}

/**
 * Compiled code does the same in place, as a call would cost it its registers.
 * @param {i32} cell an old cell, young again as to its mark
 * @returns {void}
 */
function remember(cell) {
	store8(cell + MARK, 0);
	const next = load32(REMEMBERED_NEXT);
	store32(next, cell);
	if (next < load32(REMEMBERED_END)) store32(REMEMBERED_NEXT, next + 4);
}

/**
 * @param {i64} value a value
 * @returns {void}
 */
function mark(value) {
	const tag = tagOf(value);
	if (
		tag >= TAG_INTERNAL &&
		tag <= TAG_OBJECT &&
		tag !== TAG_BOOLEAN &&
		tag !== TAG_EMPTY
	) {
		markCell(low32(value));
	}
}

/**
 * @param {i32} start where some values are
 * @param {i32} count how many
 * @returns {void}
 */
function markAll(start, count) {
	for (let i = 0; i < count; i++) mark(load64(start + i * 8));
}

/**
 * Marks what the stack holds, past its gaps.
 * @returns {void}
 */
function markStack() {
	const top = load32(STACK_TOP);
	let at = load32(STACK_BASE);
	while (at < top) {
		const value = load64(at);
		at += 8;
		if (tagOf(value) !== TAG_EMPTY) mark(value);
		else if (low32(value) > GAP) at += low32(value) - GAP;
	}
}

/**
 * Takes some of the stack that holds no value.
 * @param {i32} at its top
 * @param {i32} bytes how much, more than 8 and a multiple of it
 * @returns {i32} its top then
 */
function leaveGap(at, bytes) {
	store64(at, pack(TAG_EMPTY, GAP + bytes - 8));
	return at + bytes;
}

/**
 * Marks what a cell holds.
 * @param {i32} cell a cell just marked
 * @returns {void}
 */
function trace(cell) {
	const kind = load8(cell);
	if (kind === KIND_OBJECT) {
		const shape = load32(cell + OBJECT_SHAPE);
		markCell(shape);
		markAll(load32(cell + OBJECT_SLOTS), load32(shape + SHAPE_COUNT));
		markAll(
			load32(cell + OBJECT_ELEMENTS),
			load32(cell + OBJECT_ELEMENT_COUNT)
		);
		markCell(load32(cell + OBJECT_ROOT_SHAPE));
		// A function's first field is its place in the table and its scope.
		if ((flagsOf(cell) & IS_CALLABLE) !== 0) {
			markCell(load32(cell + OBJECT_DATA + 4));
		} else {
			mark(load64(cell + OBJECT_DATA));
		}
		mark(load64(cell + OBJECT_EXTRA));
	} else if (kind === KIND_STRING) {
		markCell(load32(cell + STRING_LEFT));
		markCell(load32(cell + STRING_RIGHT));
	} else if (kind === KIND_SCOPE) {
		markCell(load32(cell + SCOPE_PARENT));
		markAll(cell + SCOPE_SLOTS, load32(cell + SCOPE_COUNT));
	} else if (kind === KIND_SHAPE) {
		markCell(load32(cell + SHAPE_PROTOTYPE));
		markCell(load32(cell + SHAPE_TABLE));
	} else if (kind === KIND_TABLE) {
		const entries = load32(cell + TABLE_ENTRIES);
		const used = load32(cell + TABLE_USED);
		for (let i = 0; i < used; i++) mark(load64(entries + i * ENTRY_SIZE));
	} else if (kind === KIND_ACCESSOR) {
		mark(load64(cell + ACCESSOR_GETTER));
		mark(load64(cell + ACCESSOR_SETTER));
	} else if (kind === KIND_SYMBOL) {
		mark(load64(cell + SYMBOL_DESCRIPTION));
	} else if (kind === KIND_COLLECTION) {
		if ((flagsOf(cell) & COLLECTION_IS_WEAK) !== 0) {
			store32(cell + COLLECTION_NEXT_WEAK, load32(WEAK_COLLECTIONS));
			store32(WEAK_COLLECTIONS, cell);
			return;
		}
		const entries = load32(cell + COLLECTION_ENTRIES);
		const used = load32(cell + COLLECTION_USED);
		for (let i = 0; i < used; i++) {
			mark(load64(entries + i * HELD_SIZE + HELD_KEY));
			mark(load64(entries + i * HELD_SIZE + HELD_VALUE));
		}
	}
}

/**
 * Traces every cell marked so far, and those each one holds.
 * @returns {void}
 */
function traceAll() {
	while (load32(PENDING_COUNT) !== 0) trace(popPending());
}

/**
 * Keeps the values of weak collections whose keys something else reaches,
 * until that reaches no other key.
 * @returns {void}
 */
function traceWeak() {
	let isDone = false;
	while (!isDone) {
		let cell = load32(WEAK_COLLECTIONS);
		while (cell !== 0) {
			const entries = load32(cell + COLLECTION_ENTRIES);
			const used = load32(cell + COLLECTION_USED);
			for (let i = 0; i < used; i++) {
				const entry = entries + i * HELD_SIZE;
				if (isReached(load64(entry))) mark(load64(entry + HELD_VALUE));
			}
			cell = load32(cell + COLLECTION_NEXT_WEAK);
		}
		isDone = load32(PENDING_COUNT) === 0;
		traceAll();
	}
}

/**
 * @param {i64} key a key of a weak collection, or the hole a removed one leaves
 * @returns {boolean} whether it is marked
 */
function isReached(key) {
	return key !== holeValue() && isMarked(low32(key));
}

/**
 * Takes the entries of the keys nothing reaches off the weak collections.
 * @returns {void}
 */
function forgetWeak() {
	let cell = load32(WEAK_COLLECTIONS);
	store32(WEAK_COLLECTIONS, 0);
	while (cell !== 0) {
		const entries = load32(cell + COLLECTION_ENTRIES);
		const used = load32(cell + COLLECTION_USED);
		let kept = 0;
		for (let i = 0; i < used; i++) {
			const entry = entries + i * HELD_SIZE;
			if (!isReached(load64(entry))) continue;
			if (i !== kept) copyBytes(entries + kept * HELD_SIZE, entry, HELD_SIZE);
			kept++;
		}
		if (kept !== used) {
			store32(cell + COLLECTION_USED, kept);
			store32(cell + COLLECTION_LIVE, kept);
			store32(cell + COLLECTION_FIRST, 0);
			linkBuckets(cell);
		}
		cell = load32(cell + COLLECTION_NEXT_WEAK);
	}
}

/**
 * @param {i64} key a collection's key: a number, an atom, or another cell's value
 * @returns {i32} a hash of it
 */
function hashKey(key) {
	if (tagOf(key) === TAG_BIGINT) return 1;
	const mixed = Math.imul(low32(key), 0x2c1b3c6d) ^ low32(key >> BigInt(32));
	const spread = Math.imul(mixed ^ (mixed >>> 15), 0x297a2d39);
	return spread ^ (spread >>> 15);
}

/**
 * Puts every entry of a collection, none of them removed, in its bucket.
 * @param {i32} cell the collection
 * @returns {void}
 */
function linkBuckets(cell) {
	const entries = load32(cell + COLLECTION_ENTRIES);
	const capacity = load32(cell + COLLECTION_CAPACITY);
	const used = load32(cell + COLLECTION_USED);
	const buckets = entries + capacity * HELD_SIZE;
	for (let i = 0; i < capacity; i++) store32(buckets + i * 4, -1);
	for (let i = 0; i < used; i++) {
		const entry = entries + i * HELD_SIZE;
		const bucket = buckets + (hashKey(load64(entry)) & (capacity - 1)) * 4;
		store32(entry + HELD_NEXT, load32(bucket));
		store32(bucket, i);
	}
}

/**
 * Frees what a cell owns outside itself.
 * @param {i32} cell a cell nothing reaches
 * @returns {void}
 */
function emptyCell(cell) {
	const kind = load8(cell);
	if (kind === KIND_OBJECT) {
		const slots = load32(cell + OBJECT_SLOTS);
		// The first ones are in the object itself.
		if (slots !== cell + OBJECT_SIZE) release(slots);
		const elements = load32(cell + OBJECT_ELEMENTS);
		if (elements !== 0 && elements !== cell + OBJECT_SIZE) release(elements);
		// See `createInstance` and `findMethod`.
		if ((flagsOf(cell) & (IS_CLASS | IS_NOTED)) !== 0) {
			store32(IS_STALE, load32(IS_STALE) | 1);
		}
	} else if (kind === KIND_STRING) {
		const flat = load32(cell + STRING_FLAT);
		if ((flagsOf(cell) & STRING_IS_ATOM) !== 0) forgetAtom(cell, flat);
		if (flat !== cell + STRING_SIZE) stringRelease(flat);
	} else if (kind === KIND_TABLE) {
		const entries = load32(cell + TABLE_ENTRIES);
		if (entries !== 0) release(entries);
		const buckets = load32(cell + TABLE_BUCKETS);
		if (buckets !== 0) release(buckets);
	} else if (kind === KIND_COLLECTION) {
		release(load32(cell + COLLECTION_ENTRIES));
	} else if (kind === KIND_BUFFER) {
		release(load32(cell + BUFFER_BYTES));
	}
}

/**
 * @param {i32} cell an atom being freed
 * @param {i32} text its units
 * @returns {void}
 */
function forgetAtom(cell, text) {
	let link =
		load32(ATOMS) + (stringHash(text) & (load32(ATOM_CAPACITY) - 1)) * 4;
	while (load32(link) !== cell) link = load32(link) + STRING_ATOM_NEXT;
	store32(link, load32(cell + STRING_ATOM_NEXT));
	store32(ATOM_COUNT, load32(ATOM_COUNT) - 1);
	store32(IS_STALE, load32(IS_STALE) | 2);
}

/**
 * Frees the cells of a list that carry no mark, and puts the others in front of
 * another list. One of a full collection may be the same.
 * @param {i32} list where the list starts
 * @param {i32} into where the list of those that stay does
 * @returns {i32} how many stay
 */
function sweep(list, into) {
	const color = load32(COLOR);
	let link = list;
	let cell = load32(link);
	let kept = 0;
	let freed = 0;
	while (cell !== 0) {
		const next = load32(cell + NEXT);
		if (load8(cell + MARK) !== color) {
			store32(link, next);
			emptyCell(cell);
			// Under stress, what still points here must not find what was.
			if (load32(IS_STRESSED) !== 0) store64(cell, BigInt(-1));
			release(cell);
			freed++;
		} else {
			link = cell + NEXT;
			kept++;
		}
		cell = next;
	}
	store32(FREED_CELLS, load32(FREED_CELLS) + freed);
	if (list !== into && kept !== 0) {
		store32(link, load32(into));
		store32(into, load32(list));
		store32(list, 0);
	}
	return kept;
}

/**
 * `sweep` of the pages cells were taken from, or of every one.
 * @param {boolean} isFull whether it is of every one
 * @returns {i32} how many cells stay that were not old, or how many stay in all
 */
function sweepPages(isFull) {
	let kept = 0;
	for (let bytes = CELL_STEP; bytes <= MOST_CELL; bytes += CELL_STEP) {
		const bin = load32(BINS) + bytes;
		let link = bin + BIN_PAGES;
		let page = load32(link);
		while (page !== 0) {
			const next = load32(page);
			if (isFull || load32(page + PAGE_IS_USED) !== 0) {
				const old = isFull ? 0 : load32(page + PAGE_OLD);
				const stay = sweepPage(page);
				kept += stay - old;
				if (stay === 0) {
					store32(link, next);
					store32(page, load32(EMPTY_PAGES));
					store32(EMPTY_PAGES, page);
				} else {
					link = page;
				}
			} else {
				link = page;
			}
			page = next;
		}
		store32(bin, 0);
		store32(bin + BIN_LIMIT, 0);
		store32(bin + BIN_PAGE, load32(bin + BIN_PAGES));
	}
	return kept;
}

/**
 * Frees the cells of a page that carry no mark, and lists its free runs.
 * @param {i32} page the page
 * @returns {i32} how many cells stay
 */
function sweepPage(page) {
	const color = load32(COLOR);
	const isStressed = load32(IS_STRESSED) !== 0;
	const bytes = load32(page + PAGE_CELL);
	const end = load32(page + PAGE_END);
	let link = page + PAGE_RUNS;
	let run = 0;
	let kept = 0;
	let freed = 0;
	for (let cell = page + PAGE_CELLS; cell < end; cell += bytes) {
		const word = load32(cell);
		if (((word >>> 8) & 0xff) === color) {
			kept++;
			if (run !== 0) {
				store32(link, run);
				store32(run + RUN_END, cell);
				link = run + RUN_NEXT;
				run = 0;
			}
			continue;
		}
		if (word !== 0) {
			emptyCell(cell);
			if (isStressed) fillBytes(cell, 255, bytes);
			store32(cell, 0);
			freed++;
		}
		if (run === 0) run = cell;
	}
	if (run !== 0) {
		store32(link, run);
		store32(run + RUN_END, end);
		link = run + RUN_NEXT;
	}
	store32(link, 0);
	store32(page + PAGE_IS_USED, 0);
	store32(page + PAGE_OLD, kept);
	store32(FREED_CELLS, load32(FREED_CELLS) + freed);
	return kept;
}

/**
 * Calls `trace` with the old cells of the pages, and counts all: see `checkOld`.
 * @param {boolean} isChecked whether to trace them
 * @returns {i32} how many cells there are
 */
function walkPages(isChecked) {
	let count = 0;
	for (let bytes = CELL_STEP; bytes <= MOST_CELL; bytes += CELL_STEP) {
		let page = load32(load32(BINS) + bytes + BIN_PAGES);
		while (page !== 0) {
			const end = load32(page + PAGE_END);
			for (let cell = page + PAGE_CELLS; cell < end; cell += bytes) {
				if (load32(cell) === 0) continue;
				count++;
				if (isChecked && isMarked(cell)) checkCell(cell);
			}
			page = load32(page);
		}
	}
	return count;
}

/**
 * A shape lists those grown from it, but keeps none alive.
 * @param {i32} list where a list of shapes starts
 * @returns {void}
 */
function forgetShapes(list) {
	let shape = load32(list);
	while (shape !== 0) {
		if (isMarked(shape)) {
			let link = shape + SHAPE_CHILD;
			let child = load32(link);
			while (child !== 0) {
				const next = load32(child + SHAPE_SIBLING);
				if (!isMarked(child)) {
					store32(link, next);
				} else {
					link = child + SHAPE_SIBLING;
				}
				child = next;
			}
		}
		shape = load32(shape + NEXT);
	}
}

/**
 * @param {i32} address an instance's
 * @returns {i32} where the list of the records of its bucket starts
 */
function bucketOf(address) {
	const spread = Math.imul(address >>> 4, 0x297a2d39);
	return (
		load32(INSTANCES) +
		((spread ^ (spread >>> 15)) & (load32(INSTANCE_CAPACITY) - 1)) * 4
	);
}

/**
 * @param {i32} record a record
 * @returns {i32} the one of the instance that owns this one, `0` when none is known to
 */
function parentOf(record) {
	const parent = load32(record + RECORD_PARENT);
	if (parent === 0) return 0;
	const address = load32(record + RECORD_ADDRESS);
	const field =
		load32(parent + RECORD_ADDRESS) + load32(record + RECORD_OFFSET);
	// The field may hold another by now, and another holder may use this one.
	if (load32(field) !== address) return 0;
	const holders = load32(record + RECORD_HOLDERS);
	return holders >= 0 && load32(address + holders) !== 2 ? 0 : parent;
}

/**
 * Marks the handles of instances strict code still has, as one it lends again
 * has to be the same object.
 * @returns {boolean} whether there was one not marked yet
 */
function markInstances() {
	let isFound = false;
	const capacity = load32(INSTANCE_CAPACITY);
	for (let i = 0; i < capacity; i++) {
		let record = load32(load32(INSTANCES) + i * 4);
		while (record !== 0) {
			const handle = load32(record + RECORD_HANDLE);
			const buffer = load32(record + RECORD_BUFFER);
			if (
				!isMarked(handle) &&
				((buffer !== 0 && isMarked(buffer)) || isInstanceKept(record))
			) {
				markCell(handle);
				isFound = true;
			}
			record = load32(record + RECORD_NEXT);
		}
	}
	return isFound;
}

/**
 * @param {i32} record a record whose handle is not marked
 * @returns {boolean} whether strict code may still lend the instance
 */
function isInstanceKept(record) {
	if (
		load32(record + RECORD_STATE) !== 0 ||
		load32(record + RECORD_WINDOWS) !== 0
	) {
		return true;
	}
	if (load32(record + RECORD_OWNERS) > 1) return true;
	const holders = load32(record + RECORD_HOLDERS);
	const isAlone =
		holders < 0
			? load32(record + RECORD_IS_OWNED) === 1
			: load32(load32(record + RECORD_ADDRESS) + holders) === 1;
	if (isAlone) return false;
	const parent = parentOf(record);
	return parent === 0 || isMarked(load32(parent + RECORD_HANDLE));
}

/**
 * Takes the records of the handles nothing reaches out of their buckets.
 * @returns {i32} the list of those whose instance is to be dropped
 */
function forgetInstances() {
	const capacity = load32(INSTANCE_CAPACITY);
	for (let i = 0; i < capacity; i++) {
		let record = load32(load32(INSTANCES) + i * 4);
		while (record !== 0) {
			const parent = load32(record + RECORD_PARENT);
			if (parent !== 0 && !isMarked(load32(parent + RECORD_HANDLE))) {
				store32(record + RECORD_PARENT, 0);
			}
			record = load32(record + RECORD_NEXT);
		}
	}
	let dropped = 0;
	for (let i = 0; i < capacity; i++) {
		let link = load32(INSTANCES) + i * 4;
		let record = load32(link);
		while (record !== 0) {
			const next = load32(record + RECORD_NEXT);
			if (isMarked(load32(record + RECORD_HANDLE))) {
				link = record + RECORD_NEXT;
			} else {
				store32(link, next);
				store32(INSTANCE_COUNT, load32(INSTANCE_COUNT) - 1);
				if (load32(record + RECORD_BUFFER) !== 0) {
					// Its bytes are strict code's, or freed with the record.
					const view = load32(record + RECORD_HANDLE);
					store32(load32(view + VIEW_CELL) + BUFFER_BYTES, 0);
				}
				if (load32(record + RECORD_IS_OWNED) === 0) {
					release(record);
				} else {
					store32(record + RECORD_NEXT, dropped);
					dropped = record;
				}
			}
			record = next;
		}
	}
	return dropped;
}

/**
 * Grows the memory at once for what is allocated up to the next collection:
 * the heap itself would grow it by a page at a time.
 * @param {i32} bytes how many
 * @returns {void}
 */
function makeRoom(bytes) {
	const room = memoryPages() * PAGE - load32(HEAP_END);
	// Without so much memory, the heap still finds what is left.
	if (room < bytes) growMemory((bytes - room + PAGE - 1) >> 16);
}

/**
 * Marks what an old cell written since the last collection holds, and every
 * young shape: old ones and caches name those without `touch`, so only a full
 * collection frees them. One of a single object has none of these unless it is `IS_CACHED`.
 * @returns {void}
 */
function markRemembered() {
	const cells = load32(REMEMBERED);
	const end = load32(REMEMBERED_NEXT);
	for (let at = cells; at < end; at += 4) markCell(load32(at));
	let shape = load32(SHAPES);
	while (shape !== 0) {
		if ((flagsOf(shape) & (IS_DICTIONARY | IS_CACHED)) !== IS_DICTIONARY) {
			markCell(shape);
		}
		shape = load32(shape + NEXT);
	}
}

/**
 * Stops the program where an old cell holds one this collection would free,
 * as something wrote it without `touch`. Only stress takes the time.
 * @param {i32} list where a list of old cells starts
 * @returns {void}
 */
function checkOld(list) {
	let cell = load32(list);
	while (cell !== 0) {
		checkCell(cell);
		cell = load32(cell + NEXT);
	}
}

/**
 * @param {i32} cell an old cell
 * @returns {void}
 */
function checkCell(cell) {
	const isWeak =
		load8(cell) === KIND_COLLECTION &&
		(flagsOf(cell) & COLLECTION_IS_WEAK) !== 0;
	if (!isWeak) trace(cell);
	if (load32(PENDING_COUNT) !== 0) trap();
}

/**
 * Clears what remembers the addresses of cells that may be gone.
 * @param {boolean} isFull whether shapes may be, which the caches of programs name
 * @returns {void}
 */
function clearCaches(isFull) {
	const stale = load32(IS_STALE);
	store32(IS_STALE, 0);
	if (!isFull && (stale & 1) === 0) {
		if (stale !== 0) clearWords(load32(LOOKUPS), LOOKUP_BYTES);
		return;
	}
	let range = load32(CACHES);
	while (range !== 0) {
		clearWords(load32(range), load32(range + 4));
		range = load32(range + 8);
	}
}

/**
 * Collects as often as compiled code finds it due: the young cells, or every
 * one once the old ones have doubled. Called between two operations of
 * compiled code, whose frames hold all it still needs.
 * @returns {void}
 */
function collect() {
	const stressed = load32(IS_STRESSED);
	if (stressed !== 0) {
		const chances = load32(CHANCES) + 1;
		store32(CHANCES, chances < stressed ? chances : 0);
		if (chances < stressed) return;
	}
	const isFull =
		stressed !== 0
			? load32(COLLECTIONS_RUN) % STRESSED_ROUND === 0
			: load32(OLD_BYTES) >= load32(FULL_AT) ||
				load32(HEAP_END) >>> 1 >= load32(FULL_END);
	const isShort = load32(REMEMBERED_NEXT) === load32(REMEMBERED_END);
	collectCells(isFull || isShort);
	if (isShort) {
		const old = load32(REMEMBERED);
		makeRemembered(((load32(REMEMBERED_END) - old) >> 2) * 2);
		release(old);
	}
}

/**
 * Frees every cell that no root reaches, and the texts of small numbers only
 * `fromWhole` keeps, as each number written for the first time adds one.
 * @returns {void}
 */
function collectAll() {
	clearWords(load32(NUMBERS), NUMBER_COUNT * 8);
	collectCells(true);
}

/**
 * @param {boolean} isFull whether to free old cells too
 * @returns {void}
 */
function collectCells(isFull) {
	if (isFull) store32(COLOR, 3 - load32(COLOR));
	else markRemembered();
	store32(REMEMBERED_NEXT, load32(REMEMBERED));
	markStack();
	let range = load32(ROOTS);
	while (range !== 0) {
		markAll(load32(range), load32(range + 4));
		range = load32(range + 8);
	}
	traceAll();
	traceWeak();
	let dropped = 0;
	if (load32(INSTANCE_COUNT) !== 0) {
		while (markInstances()) {
			traceAll();
			traceWeak();
		}
		dropped = forgetInstances();
	}
	forgetWeak();
	store32(COLLECTIONS_RUN, load32(COLLECTIONS_RUN) + 1);
	if (isFull) {
		forgetShapes(SHAPES);
		forgetShapes(OLD_SHAPES);
	} else if (load32(IS_STRESSED) !== 0) {
		walkPages(true);
		checkOld(OLD_CELLS);
		checkOld(OLD_SHAPES);
	}
	let before = load32(BYTES_PAST) + load32(THRESHOLD);
	store32(FREED_CELLS, 0);
	let kept = 0;
	if (isFull) {
		before += load32(OLD_BYTES);
		store32(OLD_BYTES, 0);
		kept = sweep(OLD_CELLS, OLD_CELLS) + sweep(OLD_SHAPES, OLD_SHAPES);
	}
	kept +=
		sweepPages(isFull) + sweep(CELLS, OLD_CELLS) + sweep(SHAPES, OLD_SHAPES);
	clearCaches(isFull);
	// One dropped may own others, whose handles then own those.
	while (dropped !== 0) {
		const record = dropped;
		dropped = load32(record + RECORD_NEXT);
		const address = load32(record + RECORD_ADDRESS);
		if (load32(record + RECORD_BUFFER) !== 0) release(address);
		else dropInstance(load32(record + RECORD_KIND), address);
		release(record);
	}
	planNext(isFull, before, kept);
	store32(COLLECT_DUE, load32(IS_STRESSED) === 0 ? 0 : 1);
	armEntries();
}

/**
 * Says when to collect next, and when to collect all.
 * @param {boolean} isFull whether all of them just were
 * @param {f64} before how many bytes the cells swept took
 * @param {f64} kept how many of these cells stay
 * @returns {void}
 */
function planNext(isFull, before, kept) {
	// The bytes that stay, estimated from the cells that did.
	const live =
		load32(OLD_BYTES) + (before / (kept + load32(FREED_CELLS) + 1)) * kept;
	store32(OLD_BYTES, live < MOST_BYTES ? live | 0 : MOST_BYTES);
	if (isFull) {
		const most = live * 2;
		store32(
			FULL_AT,
			most < LEAST_OLD ? LEAST_OLD : most < MOST_BYTES ? most | 0 : MOST_BYTES
		);
		// Half of where it is and half of that again, as an address may pass 2^31.
		const end = load32(HEAP_END) >>> 1;
		store32(FULL_END, end + (end < LEAST_OLD ? LEAST_OLD : end >>> 1));
	}
	// More with more old cells, as what looks through those written then is shared.
	// Where most stay, collecting the young ones alone frees too little.
	const share = load32(OLD_BYTES) >> (kept > load32(FREED_CELLS) ? 0 : 2);
	const young =
		share < YOUNG_BYTES ? YOUNG_BYTES : share < MOST_YOUNG ? share : MOST_YOUNG;
	store32(THRESHOLD, young);
	// Under stress, whatever is allocated has the next function that starts collect.
	store32(BYTES_PAST, load32(IS_STRESSED) === 0 ? -young : 0);
	makeRoom(young);
}

/**
 * Collects at every so many chances from now on, to test what keeps values
 * alive. At every one, each value is old before its writer returns, so only
 * fewer of them tell where `touch` is missing.
 * @param {i32} every how many
 * @returns {void}
 */
function stress(every) {
	store32(IS_STRESSED, every);
	store32(COLLECT_DUE, 1);
	armEntries();
}

/**
 * @returns {boolean} whether the next code to enter a function or repeat a loop must collect
 */
function collectIsDue() {
	return load32(COLLECT_DUE) !== 0;
}

/**
 * @returns {i32} how often the collector has run
 */
function collectionsRun() {
	return load32(COLLECTIONS_RUN);
}

/**
 * @returns {i32} how many cells are live
 */
function liveCells() {
	return (
		walkPages(false) +
		countCells(CELLS) +
		countCells(OLD_CELLS) +
		countCells(SHAPES) +
		countCells(OLD_SHAPES)
	);
}

/**
 * @param {i32} list where a list of cells starts
 * @returns {i32} how many it has
 */
function countCells(list) {
	let count = 0;
	let cell = load32(list);
	while (cell !== 0) {
		count++;
		cell = load32(cell + NEXT);
	}
	return count;
}

/**
 * Makes the string literals of a program: each a word with its length and, in
 * the highest bit, whether its units take two bytes, then the units, padded to
 * four bytes.
 * @param {i32} data where they are written
 * @param {i32} count how many
 * @param {i32} into where their values go
 * @returns {void}
 */
function makeLiterals(data, count, into) {
	let at = data;
	for (let i = 0; i < count; i++) {
		const word = load32(at);
		const length = word & 0x7fffffff;
		const width = word < 0 ? 2 : 1;
		const text = newText(length, width);
		copyBytes(text + CHARACTERS, at + 4, length * width);
		store64(into + i * 8, intern(fromText(text)));
		at += (4 + length * width + 3) & -4;
	}
}

module.exports = {
	ACCESSOR_GETTER,
	ACCESSOR_SETTER,
	ACCESSOR_SIZE,
	BUFFER_BYTES,
	BUFFER_LENGTH,
	BUFFER_MAXIMUM,
	BUFFER_RECORD,
	BUFFER_SIZE,
	CALL_RECORD,
	COLLECTION_CAPACITY,
	COLLECTION_ENTRIES,
	COLLECTION_FIRST,
	COLLECTION_IS_WEAK,
	COLLECTION_LIVE,
	COLLECTION_ORDER,
	COLLECTION_SIZE,
	COLLECTION_USED,
	COLLECT_DUE,
	COPIES,
	CROSSING,
	ENTRY_LIMIT,
	ENTRY_SIZE,
	EPOCH,
	FLAGS,
	GAP,
	HELD_KEY,
	HELD_NEXT,
	HELD_ORDER,
	HELD_SIZE,
	HELD_VALUE,
	HOME_REALM,
	INSTANCES,
	INSTANCE_CAPACITY,
	INSTANCE_COUNT,
	INTERPRETER,
	INTRINSICS,
	IS_ABROAD,
	IS_CALLABLE,
	ITERATION_EPOCH,
	ITERATION_METHOD,
	ITERATION_NEXT,
	JSON_STATE,
	KIND_ACCESSOR,
	KIND_BIGINT,
	KIND_BUFFER,
	KIND_COLLECTION,
	KIND_OBJECT,
	KIND_PROGRAM,
	KIND_SHAPE,
	KIND_TABLE,
	LIKELY_METHOD,
	LOOKUPS,
	LOOSE_COUNT,
	MAXIMUM_LENGTH,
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
	PAUSED_COPIES,
	PLAIN_EPOCH,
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
	SCOPE_SLOTS,
	SCRATCH,
	SHAPES,
	SHAPE_CHILD,
	SHAPE_COUNT,
	SHAPE_PROTOTYPE,
	SHAPE_SIBLING,
	SHAPE_SIZE,
	SHAPE_TABLE,
	STACK_BASE,
	STACK_LIMIT,
	STACK_TOP,
	STRICT_DEPTH,
	STRING_INDEX,
	STRING_IS_BARE,
	STRING_IS_WIDE,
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
	VIEW_CELL,
	VIEW_LENGTH,
	VIEW_OFFSET,
	VIEW_SHIFT,
	VIEW_SIZE,
	addCaches,
	addFlags,
	addRoots,
	bucketOf,
	collect,
	collectAll,
	collectIsDue,
	collectionsRun,
	concat,
	copyFew,
	copyScope,
	countBytes,
	countedTextOf,
	flagsOf,
	fromBoolean,
	fromInt,
	fromNumber,
	fromText,
	fromUnit,
	hashKey,
	holeValue,
	indexOfText,
	intern,
	internText,
	isNullish,
	isNumber,
	isObject,
	isString,
	isSymbol,
	leaveGap,
	lengthOf,
	linkBuckets,
	liveCells,
	makeLiterals,
	makeRoom,
	narrowStack,
	newBlock,
	newCell,
	newIntrinsics,
	newListed,
	newScope,
	newSymbol,
	newText,
	nullValue,
	numberOf,
	openReserve,
	pack,
	parentOf,
	remember,
	removeFlags,
	sameBigInt,
	sameText,
	startCells,
	stress,
	symbolDescription,
	tagOf,
	takeRoom,
	textOf,
	textOfNumber,
	touch,
	undefinedValue,
	useStack,
	widenStack,
	writeText
};
