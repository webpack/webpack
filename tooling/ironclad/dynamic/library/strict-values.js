/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The arrays, maps, sets and records that cross between a program's dynamic and
 * its strict files. Each side has its own copy, which goes over item by item on
 * a tape: the values of its items alone, in the order `surface.js` reads and
 * writes them there.
 *
 * No copy is ever out of date unseen. What strict code takes over is locked:
 * any use of it throws. So is what it may write while dynamic code runs, until
 * it returns; what it only reads is compared as it returns. What strict code
 * has a copy of is known again by the address of that one, so it comes back as
 * the object it was.
 */

const { TypeError, showPlain } = require("./errors");
const {
	defineOrThrow,
	describe,
	enumerableOf,
	setIntegrity
} = require("./objects");
const { newTyped } = require("./typed-arrays");

const CLASS_ARRAY = 1;
const CLASS_PROXY = 40;
const CLASS_MAP = 52;
const CLASS_SET = 53;
// A strict class's instance: see `instances.js`.
const CLASS_INSTANCE = 170;
// What `instances.js` has `STRICT_VIEW` throw.
const IS_PART = -1;

const ENUMERABLE = 2;
const PLAIN = 7;
const ACCESSOR = 8;

// What a type is, as `surface.js` numbers them: from `ARRAY` on, one with items.
const INTEGER = 1;
const NUMBER = 2;
const FLOAT = 3;
const TEXT = 4;
const BOOLEAN = 5;
const WORD = 6;
const INSTANCE = 7;
const FUNCTION = 8;
const EITHER = 9;
const ARRAY = 20;
const MAP = 22;
const SET = 23;
// A record is 24, which no test here asks for by its number.
const TUPLE = 25;

// A function's flag of `lower.js`.
const READS_THIS = 64;

// How what is passed is taken.
const BORROWS = 0;
const WRITES = 1;
const TAKES = 2;

// What a record's count of fields has added for one strict code knows no name of.
const UNKNOWN_FIELDS = 128;

/**
 * A type that crosses.
 * @typedef {object} ValueShape
 * @property {number} kind what it is
 * @property {number} absent `1` when it may be `undefined`, `2` when `null`
 * @property {string} words it, as a message names it
 * @property {number=} least the least integer it holds
 * @property {number=} greatest the greatest
 * @property {string=} literal the one string a number or boolean may be instead
 * @property {boolean=} isNonZero whether it holds no `0`
 * @property {number=} view the number of a typed array's kind
 * @property {number=} list the number of an array's kind, when dynamic code reads such in place
 * @property {number[]=} classes the numbers of the classes an instance may be of
 * @property {number[]=} items the places of its items' types: an array's one, a map's key and value, a record's fields
 * @property {string[]=} names a record's fields
 * @property {number[] | null=} order the order strict code writes those in, `null` when it is not known
 * @property {boolean[]=} always whether each is there when it is `undefined`
 * @property {boolean=} isMember whether strict code calls such a function off what holds it
 * @property {boolean=} isOrdered whether each such record says which fields it has, in which order
 */

/**
 * A function whose parameters or result go over on a tape.
 * @typedef {object} CallPlan
 * @property {string} owner its name
 * @property {string[]} names the names of those parameters
 * @property {number[]} shapes the places of their types
 * @property {number[]} modes how each is taken
 * @property {number} result the place of the type of what it returns, `-1` when that is no such value
 * @property {boolean} calls whether dynamic code may run while it does
 * @property {boolean} isSeen whether one object may not go over twice
 * @property {boolean} isCompared whether strict code compares such objects
 */

/**
 * An object both sides have.
 * @typedef {object} Shared
 * @property {object} object it
 * @property {number} mode how strict code took it
 * @property {string} name the parameter it is or is in
 * @property {string} owner the function that took it
 * @property {boolean} isBack whether strict code gave it back
 */

/**
 * @typedef {object} Where
 * @property {string} part what of that it is
 * @property {Where | null} of what it is in
 */

/**
 * @typedef {object} Tape
 * @property {unknown[]} items what goes over
 * @property {number} at how many were read
 * @property {Shared[]} shared the objects with items among it
 * @property {number} known how many of those strict code has made its copy of
 * @property {Where[]} parts where each instance is
 * @property {object[]} handles each instance
 * @property {object[]} lives the handle of each array of strict code's own it borrows
 * @property {boolean} isLoan whether strict code lends what is on it
 * @property {number} taken how many of those were read
 * @property {string} owner the function it is for
 * @property {boolean} isReturned whether that one returned it, and takes it if not
 * @property {number} mode how what is written to it now is taken
 * @property {string} name what that is
 * @property {object | undefined} seen each object written to it, with how it was taken
 * @property {boolean} isCompared whether none may be there twice
 * @property {Map<object, Shared> | undefined} before what was known of its objects already
 */

/** @type {ValueShape[]} */
const shapes = [];
/** @type {CallPlan[]} */
const plans = [];

// By the address of strict code's copy, each object it has one of.
const copies = runtime.newCollection(false);
const FIRST_LIMIT = 4;
let limit = FIRST_LIMIT;
// The addresses of those made since the outermost call started, most of which
// strict code has freed once it returns; and how many calls run.
/** @type {number[]} */
let recent = [];
let depth = 0;

/**
 * @param {string} owner a function
 * @param {boolean} isReturned whether it returns what goes over
 * @returns {Tape} an empty one
 */
const newTape = (owner, isReturned) => ({
	items: [],
	at: 0,
	shared: [],
	known: 0,
	parts: [],
	handles: [],
	taken: 0,
	owner,
	isReturned,
	mode: BORROWS,
	name: "",
	seen: undefined,
	isCompared: false,
	before: undefined,
	lives: [],
	isLoan: false
});

// What strict code reads next, and what it has written.
let reading = newTape("", false);
/** @type {unknown[]} */
let written = [];

/**
 * @param {string} part what of a value it is
 * @param {Where | null} of where that one is
 * @returns {string} it, in words
 */
const placeOf = (part, of) => {
	let text = part;
	for (let at = of; at !== null; at = at.of) {
		if (at.part !== "") text += ` of ${at.part}`;
	}
	return text;
};

/**
 * @param {unknown} value any value
 * @returns {string} it, as a message shows it
 */
const shown = (value) =>
	typeof value === "string"
		? `"${value}"`
		: value === 0 && 1 / value < 0
			? "-0"
			: showPlain(value);

/**
 * @param {Tape} tape where a value was to go
 * @param {string} words what it had to be
 * @param {unknown} value it
 * @param {string} part what of `of` it is
 * @param {Where | null} of what it is in
 * @returns {never} it throws
 */
const refuse = (tape, words, value, part, of) => {
	const place = placeOf(part, of);
	throw new TypeError(
		tape.isReturned
			? `${tape.owner} ${tape.mode === WRITES ? "left" : "returned"} ${shown(value)}${
					place === "" ? "" : ` as ${place}`
				}, not ${words} as its strict caller declares`
			: `${tape.owner} takes ${words} as ${place}, not ${shown(value)}`
	);
};

// The handle of each array that reads one of strict code's own: see `STRICT_LIST`.
const lives = runtime.newCollection(true);
// By the place of its type, how each is read and written.
const listPlans = [];

/**
 * @param {unknown} name a property's name
 * @returns {number} the index it is, `-1` when it is none
 */
const indexOf = (name) => {
	if (typeof name !== "string") return -1;
	const index = runtime.toInteger(name);
	return index >= 0 && index < 4294967295 && `${index}` === name ? index : -1;
};

/**
 * @param {string} message what an array of strict code's cannot do
 * @returns {never} it throws
 */
const refuseList = (message) => {
	throw new TypeError(
		`an array strict code has ${message}: it has an item at each place`
	);
};

/**
 * What an array of a strict instance is for dynamic code: a proxy, whose target
 * is an empty array with what the program adds to it beside its items. Its
 * handler has the array's `handle`, and how many items at its end are `gone`:
 * `delete` takes those, as `pop` does before it writes `length`. Strict code
 * cannot have the array meanwhile.
 */
const listTraps = {
	get(target, name) {
		const { handle, plan, gone } = this;
		if (name === "length") return runtime.countItems(handle);
		const index = indexOf(name);
		if (index === -1) return target[name];
		return index < runtime.countItems(handle) - gone
			? runtime.readItem(handle, plan.field, index)
			: undefined;
	},
	has(target, name) {
		const index = indexOf(name);
		return index === -1
			? name in target
			: index < runtime.countItems(this.handle) - this.gone;
	},
	set(target, name, value, receiver) {
		const { handle, plan, gone } = this;
		if (runtime.getHeld(lives, receiver) !== handle) {
			return refuseList("cannot be what another object inherits from");
		}
		const count = runtime.countItems(handle);
		if (name === "length") {
			const length = runtime.toNumber(value);
			if (length !== length >>> 0) throw new RangeError("Invalid array length");
			if (length > count - gone && (length > count || gone !== 0)) {
				refuseList("cannot grow so");
			}
			if (gone !== 0) {
				this.gone = 0;
				runtime.returnInstance(handle);
			}
			if (length < count) plan.cut(handle, length);
			return true;
		}
		const index = indexOf(name);
		if (index === -1) {
			target[name] = value;
			return true;
		}
		if (index > count || (gone !== 0 && index >= count - gone)) {
			refuseList("cannot be written past its end");
		}
		if (plan.put === undefined) {
			throw new TypeError(
				"an array strict code has cannot take another array: the two would be copies of each other"
			);
		}
		if (index === count) plan.add(handle, value);
		else plan.put(handle, index, value);
		return true;
	},
	deleteProperty(target, name) {
		const { handle, gone } = this;
		const index = indexOf(name);
		if (index === -1) return delete target[name];
		const count = runtime.countItems(handle) - gone;
		if (index >= count) return true;
		if (index !== count - 1) refuseList("cannot lose one within");
		if (gone === 0 && runtime.lendInstance(handle, true) === 0) {
			throw new TypeError(
				"an array strict code has cannot be written: a strict function that still runs is using it"
			);
		}
		this.gone = gone + 1;
		return true;
	},
	defineProperty(target, name, given) {
		if (name !== "length" && indexOf(name) === -1) {
			defineOrThrow(target, name, given);
			return true;
		}
		if (
			!("value" in given) ||
			(name !== "length" &&
				!(given.writable && given.enumerable && given.configurable))
		) {
			refuseList("has plain properties only");
		}
		return this.set(target, name, given.value, this.proxy);
	},
	getOwnPropertyDescriptor(target, name) {
		const isLength = name === "length";
		if (!isLength && indexOf(name) === -1) {
			return describe(target, runtime.toKey(name));
		}
		if (!isLength && !this.has(target, name)) return undefined;
		return {
			value: this.get(target, name),
			writable: true,
			enumerable: !isLength,
			configurable: !isLength
		};
	},
	ownKeys(target) {
		const count = runtime.countItems(this.handle) - this.gone;
		const names = [];
		for (let i = 0; i < count; i++) runtime.push(names, `${i}`);
		const others = runtime.ownKeys(target);
		for (let i = 0; i < others.length; i++) runtime.push(names, others[i]);
		return names;
	},
	preventExtensions() {
		return refuseList("cannot be frozen");
	}
};

runtime.STRICT_LIST_PLAN((place, field, put, add, cut) => {
	while (listPlans.length <= place) runtime.push(listPlans, undefined);
	listPlans[place] = { field, put, add, cut };
});

runtime.STRICT_LIST((place) => {
	const handler = {
		__proto__: listTraps,
		handle: undefined,
		plan: listPlans[place],
		proxy: undefined,
		gone: 0
	};
	const proxy = runtime.newProxy([], handler, undefined);
	handler.proxy = proxy;
	const handle = runtime.newObject(null, CLASS_INSTANCE);
	runtime.defineData(handle, runtime.toKey("list"), proxy, PLAIN);
	handler.handle = handle;
	runtime.setHeld(lives, proxy, handle);
	return handle;
});

/**
 * @param {ValueShape} shape a type without items
 * @param {unknown} value any value
 * @returns {boolean} whether it is of that type
 */
const fits = (shape, value) => {
	if (value === undefined) return (shape.absent & 1) !== 0;
	if (value === null) return (shape.absent & 2) !== 0;
	switch (shape.kind) {
		case INTEGER:
			return (
				typeof value === "number" &&
				value >= shape.least &&
				value <= shape.greatest &&
				value % 1 === 0 &&
				!(shape.isNonZero && value === 0)
			);
		case NUMBER:
			return typeof value === "number";
		case FLOAT:
			return (
				typeof value === "number" &&
				(runtime.fround(value) === value || value !== value)
			);
		case TEXT:
			return typeof value === "string";
		case BOOLEAN:
			return typeof value === "boolean";
		case WORD:
			return (
				typeof value === "bigint" &&
				value >= shape.least &&
				value < shape.greatest
			);
		case INSTANCE: {
			const kind = runtime.kindOf(value);
			for (let i = 0; i < shape.classes.length; i++) {
				if (shape.classes[i] === kind) return true;
			}
			return false;
		}
		case EITHER:
			return value === shape.literal || fits(shapes[shape.items[0]], value);
		default:
			return runtime.isCallable(value);
	}
};

/**
 * @param {ValueShape} shape a number or boolean that may be one string too
 * @param {unknown} value one
 * @returns {number} `0` when it is absent, `1` when it is that string, `2` otherwise
 */
const whatOf = (shape, value) =>
	value === undefined || value === null ? 0 : value === shape.literal ? 1 : 2;

/**
 * @param {ValueShape} shape a type with items
 * @param {unknown} value any value
 * @returns {boolean} whether it is one of that type, whatever its items are
 */
const isOfShape = (shape, value) => {
	if (!runtime.isObject(value)) return false;
	const kind = runtime.classOf(value);
	switch (shape.kind) {
		case ARRAY:
			return (
				kind === CLASS_ARRAY || !runtime.isHole(runtime.getHeld(lives, value))
			);
		case TUPLE:
			return kind === CLASS_ARRAY && value.length === shape.items.length;
		case MAP:
			return kind === CLASS_MAP;
		case SET:
			return kind === CLASS_SET;
		default:
			return (
				kind !== CLASS_PROXY &&
				kind !== CLASS_INSTANCE &&
				!runtime.isCallable(value)
			);
	}
};

/**
 * @param {Tape} tape where it goes
 * @param {object} object a record
 * @param {string} name one of its fields
 * @returns {unknown} that one's value, read without running any code
 */
const fieldOf = (tape, object, name) => {
	const key = runtime.toPropertyKey(name);
	for (let at = object; at !== null; at = runtime.getPrototype(at)) {
		if (!runtime.getOwn(at, key)) continue;
		if ((runtime.foundFlags() & ACCESSOR) === 0) return runtime.foundValue();
		throw new TypeError(
			`${tape.owner} ${tape.isReturned ? "returned" : "takes"} an object whose \`${name}\` is an accessor: strict code reads each field once`
		);
	}
	return undefined;
};

/**
 * Notes an object with items, and refuses one that may not go over twice.
 * @param {Tape} tape where it goes
 * @param {ValueShape} shape its type
 * @param {object} value it
 * @param {string} part what of `of` it is
 * @param {Where | null} of what it is in
 * @returns {void}
 */
const note = (tape, shape, value, part, of) => {
	if (tape.seen === undefined) return;
	const before = runtime.getHeld(tape.seen, value);
	if (runtime.isHole(before)) {
		runtime.setHeld(tape.seen, value, tape.mode);
		return;
	}
	const mode = before > tape.mode ? before : tape.mode;
	if (mode === BORROWS && !tape.isCompared) return;
	const place = placeOf(part, of);
	const isGiven = tape.isReturned
		? `${tape.owner} returned one object twice${place === "" ? "" : `, as ${place} too`}`
		: `${tape.owner} is given ${place} twice`;
	throw new TypeError(
		`${isGiven}, and ${
			mode === WRITES
				? "writes one of the two copies it reads"
				: mode === TAKES
					? "strict code owns each once"
					: "strict code, which has two copies, compares such objects"
		}`
	);
};

/**
 * Borrows an array of strict code's own while that has a copy of it.
 * @param {Tape} tape where it goes
 * @param {unknown} value an array
 * @param {string} part what of `of` it is
 * @param {Where | null} of what it is in
 * @returns {void}
 */
const borrowLive = (tape, value, part, of) => {
	const handle = runtime.getHeld(lives, value);
	if (runtime.isHole(handle) || tape.isLoan) return;
	const { mode, owner, isReturned } = tape;
	const isWritten = mode === WRITES && of === null;
	if (isReturned && isWritten) return;
	const place = placeOf(part, of);
	if (isReturned) {
		throw new TypeError(
			`${owner} returned an array${place === "" ? "" : ` as ${place}`} that strict code owns already, or that is in use`
		);
	}
	if (mode !== BORROWS && !isWritten) {
		throw new TypeError(
			`${owner} cannot take ${place} over: strict code owns it already, or it is in use`
		);
	}
	if (runtime.lendInstance(handle, isWritten) === 0) {
		throw new TypeError(
			`${owner} cannot use ${place}: a strict function that still runs is using it`
		);
	}
	runtime.push(tape.lives, handle);
};

/**
 * @param {Tape} tape a tape whose call is over
 * @returns {void}
 */
const returnLives = ({ lives: borrowed }) => {
	for (let i = borrowed.length - 1; i >= 0; i--) {
		runtime.returnInstance(borrowed[i]);
	}
	borrowed.length = 0;
};

/**
 * Writes a value to a tape, once it is known to be of its type.
 * @param {Tape} tape the tape
 * @param {number} place its type's place
 * @param {unknown} value the value
 * @param {string} part what of `of` it is
 * @param {Where | null} of what it is in
 * @returns {void}
 */
const encode = (tape, place, value, part, of) => {
	const shape = shapes[place];
	const { items } = tape;
	if (shape.kind < ARRAY) {
		if (shape.view !== undefined && runtime.kindOf(value) === -1) {
			// One that shows a part of its buffer is copied for a call, and only for that.
			runtime.lendView(
				value,
				shape.view,
				tape.isReturned || tape.mode !== BORROWS
			);
		}
		if (!fits(shape, value)) refuse(tape, shape.words, value, part, of);
		if (shape.kind === INTEGER) {
			// An integer has no `-0`: whether strict code wrote a `0` there cannot be told.
			if (tape.mode !== BORROWS && value === 0 && 1 / value < 0) {
				throw new TypeError(
					tape.isReturned
						? `${tape.owner} returned -0 where its strict caller declares an integer`
						: `${tape.owner} takes integers it may write in \`${tape.name}\`, not -0`
				);
			}
		} else if (shape.kind === INSTANCE) {
			if (value !== undefined && value !== null) {
				runtime.push(tape.parts, { part, of });
				runtime.push(tape.handles, value);
			}
		} else if (shape.kind === EITHER) {
			const what = whatOf(shape, value);
			runtime.push(items, what);
			if (what !== 2) return;
		} else if (shape.kind === FUNCTION && shape.absent !== 0) {
			const isThere = value !== undefined && value !== null;
			runtime.push(items, isThere ? 1 : 0);
			if (!isThere) return;
		}
		// Node.js gives it the object it is read off, which strict code has no more.
		if (
			shape.kind === FUNCTION &&
			shape.isMember === true &&
			(runtime.objectFlags(value) & READS_THIS) !== 0
		) {
			throw new TypeError(
				`${tape.owner} keeps ${placeOf(part, of) || "what it is given"}, a function that reads \`this\`: strict code calls it with none`
			);
		}
		runtime.push(items, value);
		return;
	}
	if (shape.absent !== 0) {
		const isAbsent =
			(value === undefined && (shape.absent & 1) !== 0) ||
			(value === null && (shape.absent & 2) !== 0);
		runtime.push(items, isAbsent ? 0 : 1);
		if (isAbsent) return;
	}
	const lock = runtime.lockOf(value);
	if (lock !== undefined) throw new TypeError(lock);
	if (!isOfShape(shape, value)) refuse(tape, shape.words, value, part, of);
	note(tape, shape, value, part, of);
	if (shape.list !== undefined) borrowLive(tape, value, part, of);
	const own = { part, of };
	const types = shape.items;
	switch (shape.kind) {
		case ARRAY: {
			const count = value.length;
			runtime.push(items, count);
			for (let i = 0; i < count; i++) {
				encode(tape, types[0], value[i], "each item", own);
			}
			break;
		}
		case MAP:
		case SET: {
			const held = runtime.dataOf(value);
			runtime.push(items, runtime.countHeld(held));
			const cursor = runtime.newCursor(held);
			while (runtime.moveCursor(cursor)) {
				encode(
					tape,
					types[0],
					runtime.cursorKey(cursor),
					shape.kind === MAP ? "each key" : "each item",
					own
				);
				if (shape.kind === MAP) {
					encode(
						tape,
						types[1],
						runtime.cursorValue(cursor),
						"each value",
						own
					);
				}
			}
			break;
		}
		default:
			for (let i = 0; i < types.length; i++) {
				const name = shape.names[i];
				encode(
					tape,
					types[i],
					shape.kind === TUPLE ? value[i] : fieldOf(tape, value, name),
					shape.kind === TUPLE ? `item ${i}` : `\`${name}\``,
					own
				);
			}
	}
	const before =
		tape.before === undefined ? undefined : runtime.getHeld(tape.before, value);
	if (before !== undefined && !runtime.isHole(before)) {
		runtime.push(tape.shared, before);
	} else {
		runtime.push(tape.shared, {
			object: value,
			mode: tape.mode,
			name: tape.name,
			owner: tape.owner,
			isBack: false
		});
	}
};

/**
 * @param {Tape} tape a tape, from where it is read
 * @param {number} place a type's place
 * @param {unknown} value a value
 * @returns {boolean} whether it still is what was written there
 */
const isSame = (tape, place, value) => {
	const shape = shapes[place];
	const { items } = tape;
	if (shape.kind < ARRAY) {
		if (shape.kind === EITHER) {
			const what = items[tape.at++];
			if (what !== whatOf(shape, value)) return false;
			if (what !== 2) return true;
		}
		if (shape.kind === FUNCTION && shape.absent !== 0) {
			const isThere = value !== undefined && value !== null;
			if ((items[tape.at++] === 1) !== isThere) return false;
			if (!isThere) return true;
		}
		return runtime.sameValueZero(items[tape.at++], value);
	}
	if (shape.absent !== 0) {
		const isThere = value !== undefined && value !== null;
		if ((items[tape.at++] === 1) !== isThere) return false;
		if (!isThere) return true;
	}
	if (runtime.lockOf(value) !== undefined || !isOfShape(shape, value)) {
		return false;
	}
	const types = shape.items;
	switch (shape.kind) {
		case ARRAY: {
			const count = items[tape.at++];
			if (value.length !== count) return false;
			for (let i = 0; i < count; i++) {
				if (!isSame(tape, types[0], value[i])) return false;
			}
			break;
		}
		case MAP:
		case SET: {
			const held = runtime.dataOf(value);
			if (items[tape.at++] !== runtime.countHeld(held)) return false;
			const cursor = runtime.newCursor(held);
			while (runtime.moveCursor(cursor)) {
				if (!isSame(tape, types[0], runtime.cursorKey(cursor))) return false;
				if (
					shape.kind === MAP &&
					!isSame(tape, types[1], runtime.cursorValue(cursor))
				) {
					return false;
				}
			}
			break;
		}
		default:
			for (let i = 0; i < types.length; i++) {
				const held =
					shape.kind === TUPLE
						? value[i]
						: fieldOf(tape, value, shape.names[i]);
				if (!isSame(tape, types[i], held)) return false;
			}
	}
	return tape.shared[tape.known++].object === value;
};

/**
 * Lets go of the objects whose copy strict code has freed.
 * @returns {void}
 */
const sweepCopies = () => {
	const gone = [];
	const cursor = runtime.newCursor(copies);
	while (runtime.moveCursor(cursor)) {
		const address = runtime.cursorKey(cursor);
		if (!runtime.isKept(address)) runtime.push(gone, address);
	}
	for (let i = 0; i < gone.length; i++) runtime.deleteHeld(copies, gone[i]);
	const own = recent;
	recent = [];
	for (let i = 0; i < own.length; i++) {
		if (runtime.isKept(own[i])) runtime.push(recent, own[i]);
	}
	const left = runtime.countHeld(copies) * 2;
	limit = left < FIRST_LIMIT ? FIRST_LIMIT : left;
};

/**
 * @param {number} address where strict code's copy is
 * @param {Shared | Function} shared what it is one of
 * @returns {void}
 */
const remember = (address, shared) => {
	if (runtime.countHeld(copies) >= limit) sweepCopies();
	runtime.markCopy(address);
	runtime.setHeld(copies, address, shared);
	runtime.push(recent, address);
};

/**
 * Lets go of what the calls that ended had copies of: what strict code still has is for `sweepCopies`.
 * @returns {void}
 */
const endCopies = () => {
	if (depth !== 0) return;
	for (let i = 0; i < recent.length; i++) {
		if (!runtime.isKept(recent[i])) runtime.deleteHeld(copies, recent[i]);
	}
	if (recent.length !== 0) recent = [];
};

/**
 * @param {number} address where something of strict code's is
 * @returns {Shared | Function | undefined} what it is a copy of, `undefined` when it made it itself
 */
const recall = (address) => {
	const shared = runtime.getHeld(copies, address);
	return runtime.isHole(shared) || !runtime.isKept(address)
		? undefined
		: shared;
};

/**
 * What strict code wrote, as it is read.
 * @typedef {object} Written
 * @property {unknown[]} items it
 * @property {number} at how many were read
 * @property {{ shared: Shared, lock: string | undefined, isNew: boolean }[] | undefined} handed where each object read goes, when it is only lent
 */

/**
 * @returns {Written} what strict code wrote since this was last asked
 */
const takeWritten = () => {
	const items = written;
	written = [];
	return { items, at: 0, handed: undefined };
};

/**
 * @param {Shared} shared what strict code only reads
 * @returns {never} it throws
 */
const refuseChange = ({ name, owner }) => {
	throw new TypeError(
		`\`${name}\` was changed while ${owner} read a copy of it`
	);
};

/**
 * Makes an object what strict code's copy of it is, changing only what differs.
 * @param {Written} from what strict code wrote
 * @param {ValueShape} shape its type
 * @param {Shared} shared the object
 * @param {number[] | undefined} ranks the fields it has, in their order, where strict code says
 * @returns {void}
 */
const refill = (from, shape, shared, ranks) => {
	const { object, mode } = shared;
	const isRead = mode === BORROWS;
	const types = shape.items;
	switch (shape.kind) {
		case ARRAY:
		case TUPLE: {
			const count = shape.kind === TUPLE ? types.length : from.items[from.at++];
			for (let i = 0; i < count; i++) {
				const item = decode(from, types[shape.kind === TUPLE ? i : 0]);
				if (i < object.length && runtime.sameValue(object[i], item)) continue;
				if (isRead) refuseChange(shared);
				object[i] = item;
			}
			if (object.length !== count) {
				if (isRead) refuseChange(shared);
				object.length = count;
			}
			break;
		}
		case MAP:
		case SET: {
			const count = from.items[from.at++];
			const keys = [];
			const values = [];
			for (let i = 0; i < count; i++) {
				runtime.push(keys, decode(from, types[0]));
				runtime.push(
					values,
					shape.kind === MAP ? decode(from, types[1]) : keys[i]
				);
			}
			const held = runtime.dataOf(object);
			const old = [];
			const cursor = runtime.newCursor(held);
			while (runtime.moveCursor(cursor)) {
				runtime.push(old, runtime.cursorKey(cursor));
			}
			// Strict code took some out and added others behind the rest.
			let at = 0;
			for (let i = 0; i < old.length; i++) {
				if (at < count && runtime.sameValueZero(old[i], keys[at])) {
					if (
						shape.kind === MAP &&
						!runtime.sameValue(runtime.getHeld(held, old[i]), values[at])
					) {
						if (isRead) refuseChange(shared);
						runtime.setHeld(held, old[i], values[at]);
					}
					at++;
				} else {
					if (isRead) refuseChange(shared);
					runtime.deleteHeld(held, old[i]);
				}
			}
			for (; at < count; at++) {
				if (isRead) refuseChange(shared);
				runtime.setHeld(held, keys[at], values[at]);
			}
			break;
		}
		default: {
			if (ranks === undefined) {
				for (let i = 0; i < types.length; i++) {
					const item = decode(from, types[i]);
					const name = shape.names[i];
					if (runtime.sameValue(object[name], item)) continue;
					if (isRead) refuseChange(shared);
					object[name] = item;
				}
				break;
			}
			const values = [];
			for (let i = 0; i < types.length; i++) {
				runtime.push(values, decode(from, types[i]));
			}
			for (let i = 0; i < ranks.length; i++) {
				if (ranks[i] === -1) continue;
				const item = values[ranks[i]];
				const name = shape.names[ranks[i]];
				if (
					runtime.sameValue(object[name], item) &&
					(item !== undefined ||
						runtime.getOwn(object, runtime.toPropertyKey(name)))
				) {
					continue;
				}
				if (isRead) refuseChange(shared);
				object[name] = item;
			}
		}
	}
};

/**
 * @param {Written} from what strict code wrote
 * @param {ValueShape} shape a type with items
 * @param {number[] | undefined} ranks the fields it has, in their order, where strict code says
 * @returns {object} a new object of it
 */
const make = (from, shape, ranks) => {
	const types = shape.items;
	switch (shape.kind) {
		case ARRAY:
		case TUPLE: {
			const count = shape.kind === TUPLE ? types.length : from.items[from.at++];
			/** @type {unknown[]} */
			const list = [];
			for (let i = 0; i < count; i++) {
				runtime.push(list, decode(from, types[shape.kind === TUPLE ? i : 0]));
			}
			return list;
		}
		case MAP:
		case SET: {
			const count = from.items[from.at++];
			const held = runtime.newCollection(false);
			for (let i = 0; i < count; i++) {
				const key = decode(from, types[0]);
				runtime.setHeld(
					held,
					key,
					shape.kind === MAP ? decode(from, types[1]) : key
				);
			}
			if (shape.kind === SET) runtime.markSet(held);
			const made = runtime.newObject(
				shape.kind === MAP ? runtime.MAP_PROTOTYPE() : runtime.SET_PROTOTYPE(),
				shape.kind === MAP ? CLASS_MAP : CLASS_SET
			);
			runtime.setData(made, held);
			return made;
		}
		default: {
			/** @type {unknown[]} */
			const values = [];
			for (let i = 0; i < types.length; i++) {
				runtime.push(values, decode(from, types[i]));
			}
			const order = ranks === undefined ? shape.order : ranks;
			if (order !== null && order.length !== 0 && order[0] === -1) {
				throw new TypeError(
					`strict code gives a copy of an object with fields ${shape.words} does not have: which, is not known`
				);
			}
			if (order === null) {
				throw new TypeError(
					`strict code gives ${shape.words} no object literal of its writes: in which order it has its fields is not known`
				);
			}
			const made = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
			for (let i = 0; i < order.length; i++) {
				const at = order[i];
				if (
					ranks === undefined &&
					values[at] === undefined &&
					!shape.always[at]
				) {
					continue;
				}
				runtime.defineData(
					made,
					runtime.toPropertyKey(shape.names[at]),
					values[at],
					PLAIN
				);
			}
			return made;
		}
	}
};

/**
 * Reads what strict code wrote.
 * @param {Written} from it
 * @param {number} place its type's place
 * @returns {unknown} it, the object it was when strict code has a copy of one
 */
const decode = (from, place) => {
	const shape = shapes[place];
	if (shape.kind === EITHER) {
		const what = from.items[from.at++];
		if (what === 1) return shape.literal;
		if (what === 0) return (shape.absent & 1) !== 0 ? undefined : null;
	}
	if (shape.kind < ARRAY) return from.items[from.at++];
	if (shape.absent !== 0 && from.items[from.at++] === 0) {
		return (shape.absent & 1) !== 0 ? undefined : null;
	}
	// What it is a copy of, or where strict code has what it made itself.
	const shared = from.items[from.at++];
	const ranks = shape.isOrdered === true ? from.items[from.at++] : undefined;
	const { handed } = from;
	if (shape.list !== undefined && typeof shared === "number") {
		const live =
			handed === undefined
				? runtime.shownAt(shared)
				: runtime.handleOf(shared, shape.list, -1, false, 0, 0);
		if (live !== undefined) {
			// Read in place, so what the tape has of it is passed over.
			from.handed = undefined;
			const count = from.items[from.at++];
			for (let i = 0; i < count; i++) decode(from, shape.items[0]);
			from.handed = handed;
			return live;
		}
	}
	if (typeof shared === "number") {
		const object = make(from, shape, ranks);
		if (handed !== undefined) {
			const own = {
				object,
				mode: WRITES,
				name: "",
				owner: "",
				isBack: false
			};
			// Lent again, it is the same one.
			remember(shared, own);
			runtime.push(handed, { shared: own, lock: undefined, isNew: true });
		}
		return object;
	}
	const lock = runtime.lockOf(shared.object);
	if (lock !== undefined) runtime.unlockObject(shared.object);
	if (handed === undefined) shared.isBack = true;
	else runtime.push(handed, { shared, lock, isNew: false });
	refill(from, shape, shared, ranks);
	return shared.object;
};

/**
 * Takes back what strict code could not take over.
 * @param {Tape} tape the tape it is on
 * @returns {void}
 */
const abandon = ({ shared }) => {
	for (let i = 0; i < shared.length; i++) {
		const { object, mode } = shared[i];
		if (mode !== BORROWS && runtime.lockOf(object) !== undefined) {
			runtime.unlockObject(object);
		}
	}
};

/**
 * @returns {never} it throws, as strict code cannot take the instance it read last
 */
const refuseInstance = () => {
	const tape = reading;
	const { part, of } = tape.parts[tape.taken - 1];
	abandon(tape);
	// Nothing was taken: see `STRICT_LEAVE`.
	tape.at = 0;
	const place = placeOf(part, of);
	throw new TypeError(
		tape.isReturned
			? `${tape.owner} returned an instance${place === "" ? "" : ` as ${place}`} that strict code owns already, or that is in use`
			: `${tape.owner} cannot take ${place} over: strict code owns it already, or it is in use`
	);
};

runtime.STRICT_VIEW((what) => {
	if (what > 0) return newTyped(what, 0);
	throw new TypeError(
		what === IS_PART
			? "strict code cannot take a typed array over that is not all its buffer shows: the two would be copies of each other"
			: "a typed array strict code has borrowed, which is not all its buffer shows, was changed through another meanwhile"
	);
});

runtime.STRICT_PLAN((types, calls) => {
	for (let i = 0; i < types.length; i++) runtime.push(shapes, types[i]);
	for (let i = 0; i < calls.length; i++) runtime.push(plans, calls[i]);
});

runtime.STRICT_TAKE(() => {
	const tape = reading;
	const item = tape.items[tape.at++];
	if (tape.taken < tape.handles.length && tape.handles[tape.taken] === item) {
		tape.taken++;
	}
	return item;
});

runtime.STRICT_PUT((value) => {
	runtime.push(written, value);
});

runtime.STRICT_KNOW((address, isWriting) => {
	if (isWriting !== 0) {
		// Asked now, as strict code may free its copy before this is read.
		runtime.push(written, recall(address) || address);
		return;
	}
	const tape = reading;
	if (tape.known < tape.shared.length) {
		remember(address, tape.shared[tape.known++]);
	}
});

/**
 * What a record strict code may copy, or give fields, is known by: as
 * `STRICT_KNOW` has it, with the order of its fields.
 * @param {number} field the number of what says where that is
 * @param {string[]} names the record's fields
 * @returns {(address: number, isWriting: number) => void} what strict code calls
 */
const noteOrder = (field, names) => (address, isWriting) => {
	if (isWriting !== 0) {
		const count = runtime.readOrder(address, field, 0);
		const order = [];
		if (count >= UNKNOWN_FIELDS) runtime.push(order, -1);
		const first = order.length;
		for (let i = count % UNKNOWN_FIELDS; i > 0; i--) runtime.push(order, 0);
		for (let i = 0; i < names.length; i++) {
			const rank = runtime.readOrder(address, field, i + 1);
			if (rank !== 0) order[first + rank - 1] = i;
		}
		runtime.STRICT_KNOW()(address, 1);
		runtime.push(written, order);
		return;
	}
	const tape = reading;
	if (tape.known < tape.shared.length) {
		const { object } = tape.shared[tape.known];
		// What strict code takes over is locked before it is read.
		const lock = runtime.lockOf(object);
		if (lock !== undefined) runtime.unlockObject(object);
		const keys = runtime.ownKeys(object);
		let count = 0;
		let isKnown = true;
		for (let i = 0; i < names.length; i++) {
			runtime.writeOrder(address, field, i + 1, 0);
		}
		for (let i = 0; i < keys.length; i++) {
			const key = keys[i];
			runtime.getOwn(object, runtime.toPropertyKey(key));
			if ((runtime.foundFlags() & ENUMERABLE) === 0) continue;
			let at = 0;
			while (at < names.length && names[at] !== key) at++;
			if (at === names.length) isKnown = false;
			else runtime.writeOrder(address, field, at + 1, ++count);
		}
		if (lock !== undefined) runtime.lockObject(object, lock);
		runtime.writeOrder(
			address,
			field,
			0,
			isKnown ? count : count + UNKNOWN_FIELDS
		);
	}
	runtime.STRICT_KNOW()(address, 0);
};

runtime.STRICT_ORDER(noteOrder);

runtime.STRICT_KEEP((address, isKept) => {
	if (isKept !== 0) return recall(address);
	remember(address, reading.items[reading.at++]);
	return undefined;
});

/**
 * @param {CallPlan} plan a function
 * @param {boolean} isReturned whether it returns what goes over
 * @returns {Tape} a tape for that
 */
const tapeOf = (plan, isReturned) => {
	const tape = newTape(plan.owner, isReturned);
	if (plan.isSeen) tape.seen = runtime.newCollection(false);
	tape.isCompared = plan.isCompared;
	return tape;
};

runtime.STRICT_ENTER((number, values) => {
	const plan = plans[number];
	const tape = tapeOf(plan, false);
	const starts = [];
	const copies = runtime.lastCopy();
	try {
		for (let i = 0; i < values.length; i++) {
			tape.mode = plan.modes[i];
			tape.name = plan.names[i];
			runtime.push(starts, {
				at: tape.items.length,
				known: tape.shared.length
			});
			encode(tape, plan.shapes[i], values[i], `\`${tape.name}\``, null);
		}
	} catch (err) {
		returnLives(tape);
		runtime.endCopies(copies);
		throw err;
	}
	const { shared } = tape;
	for (let i = 0; i < shared.length; i++) {
		const { object, mode, name } = shared[i];
		if (mode === TAKES) {
			runtime.lockObject(
				object,
				`\`${name}\` is strict code's since ${plan.owner} took it over`
			);
		} else if (mode === WRITES && plan.calls) {
			runtime.lockObject(
				object,
				`\`${name}\` is in use by ${plan.owner}, a strict function that still runs`
			);
		}
	}
	reading = tape;
	depth++;
	return { plan, values, tape, starts, copies };
});

runtime.STRICT_LEAVE((state, isThrown, given) => {
	const { plan, values, tape, starts, copies } = state;
	const { shared } = tape;
	const from = takeWritten();
	depth--;
	endCopies();
	returnLives(tape);
	runtime.endCopies(copies);
	if (isThrown && tape.at < tape.items.length) {
		abandon(tape);
		return undefined;
	}
	const result =
		isThrown || plan.result === -1 ? given : decode(from, plan.result);
	for (let i = 0; i < values.length; i++) {
		if (plan.modes[i] === WRITES && from.at < from.items.length) {
			decode(from, plan.shapes[i]);
		}
	}
	for (let i = 0; i < shared.length; i++) {
		const { object, mode, name, isBack } = shared[i];
		if (mode !== WRITES || isBack) continue;
		if (runtime.lockOf(object) !== undefined) runtime.unlockObject(object);
		runtime.lockObject(
			object,
			`strict code has what ${plan.owner} took out of \`${name}\``
		);
	}
	if (plan.calls && !isThrown) {
		for (let i = 0; i < values.length; i++) {
			if (plan.modes[i] !== BORROWS) continue;
			tape.at = starts[i].at;
			tape.known = starts[i].known;
			if (!isSame(tape, plan.shapes[i], values[i])) {
				refuseChange({ name: plan.names[i], owner: plan.owner });
			}
		}
	}
	return result;
});

runtime.STRICT_LOAN((number) => {
	const plan = plans[number];
	const from = takeWritten();
	// A call strict code makes by itself ends nowhere here.
	endCopies();
	const values = [];
	const handed = [];
	const before = newTape(plan.owner, false);
	before.isLoan = true;
	const starts = [];
	for (let i = 0; i < plan.shapes.length; i++) {
		const isLent = plan.modes[i] !== TAKES;
		from.handed = isLent ? handed : undefined;
		const value = decode(from, plan.shapes[i]);
		runtime.push(values, value);
		runtime.push(starts, {
			at: before.items.length,
			known: before.shared.length
		});
		if (isLent) encode(before, plan.shapes[i], value, "", null);
	}
	// An instance in it is lent as one passed alone is.
	const windows = [];
	const lists = [];
	for (let i = 0; i < values.length; i++) {
		const handle = runtime.getHeld(lives, values[i]);
		if (plan.modes[i] === TAKES || runtime.isHole(handle)) continue;
		runtime.push(lists, {
			handle,
			saved: runtime.openInstance(handle, plan.modes[i] === WRITES)
		});
	}
	for (let i = 0; i < before.handles.length; i++) {
		runtime.push(windows, runtime.openInstance(before.handles[i], false));
	}
	return { plan, values, handed, before, starts, windows, lists };
});

runtime.STRICT_REPAY((state, isThrown, given) => {
	const { plan, values, handed, before, starts, windows, lists } = state;
	for (let i = windows.length - 1; i >= 0; i--) {
		runtime.closeInstance(before.handles[i], windows[i]);
	}
	for (let i = lists.length - 1; i >= 0; i--) {
		runtime.closeInstance(lists[i].handle, lists[i].saved);
	}
	let failure;
	const tape = tapeOf(plan, true);
	// What strict code knew these objects as, it does again.
	tape.before = runtime.newCollection(false);
	for (let i = 0; i < handed.length; i++) {
		const { shared } = handed[i];
		runtime.setHeld(tape.before, shared.object, shared);
	}
	tape.mode = WRITES;
	for (let i = 0; i < values.length; i++) {
		const place = plan.shapes[i];
		const start = starts[i];
		if (plan.modes[i] === WRITES) {
			const sizes = [
				tape.items.length,
				tape.shared.length,
				tape.handles.length
			];
			tape.name = plan.names[i];
			try {
				encode(tape, place, values[i], `\`${plan.names[i]}\``, null);
			} catch (err) {
				if (failure === undefined) failure = { err };
				// Strict code goes on with what it lent.
				tape.items.length = sizes[0];
				tape.shared.length = sizes[1];
				tape.parts.length = sizes[2];
				tape.handles.length = sizes[2];
				const next = starts[i + 1];
				const end = next === undefined ? before.items.length : next.at;
				const knownEnd = next === undefined ? before.shared.length : next.known;
				for (let at = start.at; at < end; at++) {
					runtime.push(tape.items, before.items[at]);
				}
				for (let at = start.known; at < knownEnd; at++) {
					runtime.push(tape.shared, before.shared[at]);
				}
			}
		} else if (
			plan.modes[i] === BORROWS &&
			runtime.isHole(runtime.getHeld(lives, values[i]))
		) {
			before.at = start.at;
			before.known = start.known;
			if (!isSame(before, place, values[i]) && failure === undefined) {
				failure = {
					err: new TypeError(
						`${plan.owner} changed \`${plan.names[i]}\`, which strict code only lends it`
					)
				};
			}
		}
	}
	if (!isThrown && plan.result !== -1 && failure === undefined) {
		const from = tape.shared.length;
		tape.mode = TAKES;
		try {
			encode(tape, plan.result, given, "", null);
			for (let i = from; i < tape.shared.length; i++) {
				runtime.lockObject(
					tape.shared[i].object,
					`what ${plan.owner} returned is strict code's`
				);
			}
		} catch (err) {
			failure = { err };
		}
	}
	for (let i = 0; i < handed.length; i++) {
		const { shared, lock, isNew } = handed[i];
		if (runtime.lockOf(shared.object) !== undefined) continue;
		if (lock !== undefined) {
			runtime.lockObject(shared.object, lock);
		} else if (isNew) {
			runtime.lockObject(
				shared.object,
				`what strict code lent ${plan.owner} for a call is used after it`
			);
		}
	}
	reading = tape;
	if (!isThrown && failure !== undefined) throw failure.err;
	return given;
});

/**
 * An object of dynamic code's that strict code reads in place during a call.
 * @typedef {object} Host
 * @property {object} object it
 * @property {string} owner the function it is passed to
 * @property {string} name the parameter it is
 * @property {boolean} isEnded whether that returned
 * @property {{ object: object, address: number, place: number, give: (address: number) => void }[]} lists each array strict code has a copy of for the call
 * @property {object[]} instances each instance it borrows for the call
 */

// By its number, each such object of a call that runs, and of what strict code
// holds past it the number alone.
const hosts = runtime.newCollection(false);
let hostCount = 0;
// Given where strict code writes `{}` itself.
const EMPTY_HANDLE = -1;
const nothing = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);

/**
 * @param {number} at an object's number
 * @returns {Host | undefined} it, `undefined` for the empty one
 */
const hostAt = (at) => {
	if (at === EMPTY_HANDLE) return undefined;
	const host = runtime.getHeld(hosts, at);
	if (runtime.isHole(host)) {
		throw new TypeError(
			"strict code uses an object after the call it was passed to, which is all it is lent for"
		);
	}
	return host;
};

/**
 * @param {number} at an object's number
 * @param {string} name a member of it
 * @returns {Tape} a tape that says whose value goes on it
 */
const hostTape = (at, name) => {
	const host = hostAt(at);
	const tape = newTape(host === undefined ? "strict code" : host.owner, false);
	tape.mode = WRITES;
	tape.name = name;
	return tape;
};

/**
 * @param {number} at an object's number
 * @returns {Where | null} the parameter it is
 */
const hostPlace = (at) => {
	const host = hostAt(at);
	return host === undefined ? null : { part: `\`${host.name}\``, of: null };
};

runtime.STRICT_HOLD((owner, name, value, absent) => {
	if (
		(value === undefined && (absent & 1) !== 0) ||
		(value === null && (absent & 2) !== 0)
	) {
		return 0;
	}
	if (!runtime.isObject(value)) {
		refuse(
			newTape(owner, false),
			`an object${absent & 1 ? " or undefined" : ""}${absent & 2 ? " or null" : ""}`,
			value,
			`\`${name}\``,
			null
		);
	}
	runtime.setHeld(hosts, ++hostCount, {
		object: value,
		owner,
		name,
		lists: [],
		instances: []
	});
	return hostCount;
});

runtime.STRICT_LET_GO((at) => {
	if (at === 0) return;
	const { lists, instances } = hostAt(at);
	runtime.deleteHeld(hosts, at);
	let failure;
	for (let i = 0; i < lists.length; i++) {
		const { object, address, place, give } = lists[i];
		written = [];
		try {
			give(address);
			decode(takeWritten(), place);
		} catch (err) {
			if (failure === undefined) failure = { err };
		}
		if (runtime.lockOf(object) !== undefined) runtime.unlockObject(object);
	}
	for (let i = 0; i < instances.length; i++) {
		runtime.returnInstance(instances[i]);
	}
	if (failure !== undefined) throw failure.err;
});

runtime.STRICT_HOST((at) => {
	const host = hostAt(at);
	return host === undefined ? nothing : host.object;
});

runtime.STRICT_HOST_VALUE((at, name, value, place, literal) => {
	const shape = shapes[place];
	if (literal !== undefined ? value === literal : false) {
		return shape.kind === BOOLEAN ? 3 : true;
	}
	if (!fits(shape, value)) {
		refuse(
			hostTape(at, name),
			literal === undefined ? shape.words : `"${literal}" or ${shape.words}`,
			value,
			`\`${name}\``,
			hostPlace(at)
		);
	}
	if (literal === undefined || shape.kind !== BOOLEAN) return value;
	return value === undefined || value === null ? 2 : value ? 1 : 0;
});

runtime.STRICT_HOST_LIST((at, name, value, place, absent, read, give) => {
	if (value === undefined || value === null) {
		if ((absent & (value === null ? 2 : 1)) !== 0) return 0;
		refuse(
			hostTape(at, name),
			shapes[place].words,
			value,
			`\`${name}\``,
			hostPlace(at)
		);
	}
	const host = hostAt(at);
	for (let i = 0; i < host.lists.length; i++) {
		const known = host.lists[i];
		if (known.object === value && known.place === place) return known.address;
	}
	const tape = hostTape(at, name);
	tape.seen = runtime.newCollection(false);
	encode(tape, place, value, `\`${name}\``, hostPlace(at));
	const { shared } = tape;
	for (let i = 0; i < shared.length; i++) {
		runtime.lockObject(
			shared[i].object,
			`\`${name}\` is in use by ${tape.owner}, a strict function that still runs`
		);
	}
	const before = reading;
	reading = tape;
	try {
		const address = read();
		runtime.push(host.lists, { object: value, address, place, give });
		return address;
	} catch (err) {
		abandon(tape);
		throw err;
	} finally {
		reading = before;
	}
});

runtime.STRICT_HOST_INSTANCE((at, name, value, place, takesBoolean) => {
	if (takesBoolean && typeof value === "boolean") return value ? 1 : 2;
	const shape = shapes[place];
	if (!fits(shape, value)) {
		refuse(
			hostTape(at, name),
			`${takesBoolean ? "a boolean or " : ""}${shape.words}`,
			value,
			`\`${name}\``,
			hostPlace(at)
		);
	}
	if (value === undefined || value === null) return 0;
	const host = hostAt(at);
	for (let i = 0; i < host.instances.length; i++) {
		if (host.instances[i] === value) return runtime.addressOfInstance(value);
	}
	const address = runtime.lendInstance(value, true);
	if (address === 0) {
		throw new TypeError(
			`${host.owner} cannot borrow \`${name}\` of \`${host.name}\`: strict code owns it already, or it is in use`
		);
	}
	runtime.push(host.instances, value);
	return address;
});

// Each object that is a copy of a constant, whose change one side would not see.
const constants = runtime.newCollection(false);

runtime.STRICT_CONSTANTS((value) => runtime.hasHeld(constants, value));

/**
 * @returns {never} it throws
 */
const refuseConstant = () => {
	throw new TypeError(
		"a constant that strict and dynamic files share cannot be changed: each side has a copy"
	);
};

/**
 * @param {unknown} value what both sides have a copy of
 * @returns {unknown} it, which throws when it is changed
 */
const keepConstant = (value) => {
	if (!runtime.isObject(value) || runtime.hasHeld(constants, value)) {
		return value;
	}
	const kind = runtime.classOf(value);
	if (kind === CLASS_INSTANCE || runtime.isCallable(value)) {
		return value;
	}
	if (runtime.isView(value)) {
		// Strict code's own bytes, which the compiler may have read already.
		runtime.makeImmutable(runtime.dataOf(value));
		runtime.setHeld(constants, value, value);
		return value;
	}
	runtime.setHeld(constants, value, value);
	if (kind === CLASS_MAP || kind === CLASS_SET) {
		const names =
			kind === CLASS_MAP
				? ["set", "delete", "clear"]
				: ["add", "delete", "clear"];
		for (let i = 0; i < names.length; i++) {
			runtime.defineData(
				value,
				runtime.toPropertyKey(names[i]),
				refuseConstant,
				0
			);
		}
		const cursor = runtime.newCursor(runtime.dataOf(value));
		while (runtime.moveCursor(cursor)) {
			keepConstant(runtime.cursorKey(cursor));
			keepConstant(runtime.cursorValue(cursor));
		}
	} else {
		const keys = enumerableOf(value, 0);
		for (let i = 0; i < keys.length; i++) keepConstant(value[keys[i]]);
	}
	setIntegrity(value, true);
	return value;
};

runtime.STRICT_CONSTANT(keepConstant);

module.exports = { refuseInstance };
