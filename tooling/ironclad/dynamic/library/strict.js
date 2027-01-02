/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the dynamic side does where a program's dynamic files meet its strict
 * ones: the functions `boundary.js` makes call these when a value does not fit
 * a strict type, and for each error that crosses.
 */

const {
	Error,
	RangeError,
	SyntaxError,
	TypeError,
	URIError,
	showKey,
	showPlain
} = require("./errors");
const { defineExotic } = require("./proxies");
const { refuseInstance } = require("./strict-values");

const CLASS_ERROR = 3;

// A strict class's instance: see `instances.js`.
const CLASS_INSTANCE = 170;

// A property's flags: writable, enumerable and configurable, then what
// `proxies.js` names.
const WRITABLE = 1;
const PLAIN = 7;
const ACCESSOR = 8;
const HAS_VALUE = 128;
const HAS_GETTER = 256;
const HAS_SETTER = 512;

// What `STRICT_CROSSED` is asked for, beside one that stays strict code's too:
// as it leaves, 1, or as dynamic code runs again, 3.
const LEFT = 0;
const STORED = 2;
const KEPT = 4;
// What `STRICT_DESCRIBE` is asked for.
const NAME = 0;

// What `STRICT_BUSY` tells of, and what `STRICT_LEND` is asked beside a loan.
const IS_MOVED = 1;
const IS_REFUSED = 2;
const IS_HELD = 3;
const LAST = -1;
const KNOWN = -2;

// By its number, what each strict function a dynamic file calls is.
const known = [];
// By its number, each function the strict files take of a dynamic one, and what it is.
const imported = [];
const declared = [];
// By its class's number, an object without an instance, which handles are made from.
const templates = [];
// By its number, what writes each field of those classes, and why one does not cross.
const writers = [];
const refused = [];
// By its number, what makes a function of a strict function value of one type.
const invokers = [];
// By its place in the table, each top-level strict function a dynamic one was given.
const given = [];
// By its number, each class of errors strict code has, and what it sets.
const thrown = [];
// What strict code said last of an error that leaves it: its class, and its fields.
let told = [];
// The error of such a class that strict code takes over, which it asks the fields of.
let described;
// What strict functions lend dynamic ones, the last on top.
const lent = [];
let lentCount = 0;

/**
 * @param {unknown[]} list a list
 * @param {number} place where in it
 * @param {unknown} value what goes there
 * @returns {void}
 */
const put = (list, place, value) => {
	while (list.length <= place) runtime.push(list, undefined);
	list[place] = value;
};

// By where strict code has it, each error both sides have, and where by what it
// is here: one that strict code let go of stays until the next sweep.
const crossed = runtime.newCollection(false);
const places = runtime.newCollection(false);
let crossedLimit = 8;
// The last error dynamic code threw, until such code runs again: most are gone
// by then, and are never looked up.
let pendingAddress = 0;
let pending;

// By where its frame says that it was lent, the function each closure is, while
// what declares the closure runs.
const marked = runtime.newCollection(false);
let markLimit = 1;

/**
 * Lets go of the functions of closures whose frame is gone.
 * @returns {void}
 */
const sweepMarked = () => {
	const gone = [];
	const cursor = runtime.newCursor(marked);
	while (runtime.moveCursor(cursor)) {
		if (!runtime.isKept(runtime.cursorValue(cursor).state.frame)) {
			runtime.push(gone, runtime.cursorKey(cursor));
		}
	}
	for (let i = 0; i < gone.length; i++) runtime.deleteHeld(marked, gone[i]);
	const left = runtime.countHeld(marked) * 2;
	markLimit = left === 0 ? 1 : left;
};

runtime.STRICT_IMPORTS(imported);

runtime.STRICT_TEMPLATES(templates);

runtime.STRICT_WRITERS(writers);

runtime.STRICT_REGISTER((place, name, parameters, types, value) => {
	put(known, place, { name, parameters, types, value });
});

runtime.STRICT_CLASS((kind, constructor) => {
	put(
		templates,
		kind,
		runtime.newObject(constructor.prototype, CLASS_INSTANCE)
	);
});

runtime.STRICT_FIELD((place, kind, name, writer, reason) => {
	runtime.addField(templates[kind], runtime.toKey(name), place);
	put(refused, place, reason);
	put(
		writers,
		place,
		writer === undefined
			? () => {
					throw new TypeError(reason);
				}
			: writer
	);
});

runtime.STRICT_UNREADABLE((place) => {
	throw new TypeError(refused[place]);
});

runtime.STRICT_REFUSE((message) => {
	throw new TypeError(message);
});

runtime.STRICT_BUSY((place, index, what) => {
	if (index === -1) {
		if (declared[place].isTape) refuseInstance();
		throw new TypeError(
			`${declared[place].name} returned an instance that strict code owns already, or that is in use`
		);
	}
	const { name, parameters } = known[place];
	if (what === IS_REFUSED) {
		throw new TypeError(
			`${name} does not enter a dynamic file: the strict compiler refuses what would call it`
		);
	}
	if (what === IS_HELD) {
		throw new TypeError(
			`${name} cannot run now: it may change what a strict function that still runs is using`
		);
	}
	throw new TypeError(
		what === IS_MOVED
			? `${name} cannot take \`${parameters[index]}\` over: strict code owns it already, or it is in use`
			: `${name} cannot use \`${parameters[index]}\`: a strict function that still runs is using it`
	);
});

runtime.STRICT_INVOKER((place, make) => {
	put(invokers, place, make);
});

runtime.STRICT_LEND((kind, index, frame, mark) => {
	if (kind === LAST) {
		const state = lent[--lentCount];
		lent[lentCount] = undefined;
		// What captured nothing has no frame that ends.
		if (state.frame !== 0) state.isLent = --state.uses !== 0;
		return undefined;
	}
	if (kind === KNOWN) return known[index].value;
	if (frame !== LAST) {
		if (mark !== undefined && runtime.readMark(mark) !== 0) {
			// One closure is one function, however often it is lent.
			const known = runtime.getHeld(marked, mark);
			known.state.uses++;
			known.state.isLent = true;
			put(lent, lentCount++, known.state);
			return known.made;
		}
		const state = { isLent: true, frame, uses: 1 };
		const made = invokers[kind](index, frame, state);
		put(lent, lentCount++, state);
		if (mark !== undefined) {
			if (runtime.countHeld(marked) >= markLimit) sweepMarked();
			runtime.markCopy(frame);
			runtime.setHeld(marked, mark, { made, state });
			runtime.writeMark(mark, 1);
		}
		return made;
	}
	// A function declared at the top level is one object, however often it is given.
	for (let i = 0; i < given.length; i++) {
		if (given[i].index === index && given[i].kind === kind) {
			return given[i].made;
		}
	}
	const made = invokers[kind](index, 0, { isLent: true, frame: 0 });
	runtime.push(given, { index, kind, made });
	return made;
});

runtime.STRICT_GIVE((kind, index, frame) => {
	const state = { isLent: true, frame, handle: undefined };
	const made = invokers[kind](index, frame, state);
	// Each keeps the other: once both are gone, strict code may free the closure.
	const handle = runtime.newObject(null, CLASS_INSTANCE);
	runtime.defineData(handle, runtime.toKey("call"), made, PLAIN);
	state.handle = handle;
	runtime.holdFunction(handle, frame, index);
	return made;
});

runtime.STRICT_IMPORT((place, name, type, value, isTape) => {
	put(imported, place, value);
	put(declared, place, { name, type, isTape: isTape === true });
});

runtime.STRICT_MISMATCH((place, index, value) => {
	const shown = typeof value === "string" ? `"${value}"` : showPlain(value);
	if (index === -1) {
		const { name, type } = declared[place];
		throw new TypeError(
			`${name} returned ${shown}, not ${type} as its strict caller declares`
		);
	}
	const { name, parameters, types } = known[place];
	throw new TypeError(
		`${name} takes ${types[index]} as \`${parameters[index]}\`, not ${shown}`
	);
});

/**
 * @param {unknown} value a value
 * @returns {boolean} whether it is an error of its own, whose fields strict code reads
 */
const isGuarded = (value) =>
	runtime.isObject(value) && runtime.classOf(value) === CLASS_ERROR;

/**
 * Does to an error what is done to any object. None of this runs code of the program.
 * @template T
 * @param {Error} error an error both sides have
 * @param {() => T} run what to do
 * @returns {T} what it gives
 */
const plainly = (error, run) => {
	runtime.guard(error, false);
	try {
		return run();
	} finally {
		runtime.guard(error, true);
	}
};

/**
 * @param {Error} error an error
 * @param {string | symbol} name a property's name
 * @returns {boolean} whether strict code reads that of it
 */
const isRead = (error, name) => {
	if (name === "message" || name === "name") return true;
	const place = thrownAs(error);
	if (place === -1) return false;
	const { fields } = thrown[place];
	for (let i = 0; i < fields.length; i++) {
		if (fields[i].name === name) return true;
	}
	return false;
};

/**
 * @param {Error} error an error both sides had
 * @param {string} what what of it is changed
 * @returns {boolean} whether it is dynamic code's alone by now
 */
const claim = (error, what) => {
	if (placeOf(error) !== 0) {
		throw new TypeError(
			`${what} of an error strict code still has cannot be changed: strict code would not see it`
		);
	}
	const address = runtime.getHeld(places, error);
	if (runtime.isHole(address)) runtime.guard(error, false);
	else forget(address, error);
	return true;
};

// What an error both sides have does: all an object does, but for a change of
// what strict code reads of it.
/** @type {import("./proxies").Exotic} */
const errorMethods = {
	getOwn(error, name) {
		return plainly(error, () => {
			if (!runtime.getOwn(error, runtime.toKey(name))) return undefined;
			runtime.setFound(runtime.foundValue());
			return runtime.foundFlags();
		});
	},
	define(error, name, given, held) {
		const key = runtime.toKey(name);
		const isAccessor = (given & (HAS_GETTER | HAS_SETTER)) !== 0;
		const first = isAccessor ? runtime.getterOf(held) : held;
		const second = isAccessor ? runtime.setterOf(held) : undefined;
		const run = () => runtime.define(error, key, given, first, second);
		const isChange = () => {
			const has = runtime.getOwn(error, key);
			return (
				isAccessor ||
				(has && (runtime.foundFlags() & ACCESSOR) !== 0) ||
				!runtime.sameValue(
					has ? runtime.foundValue() : runtime.getFrom(error, key, error),
					held
				)
			);
		};
		if (
			(isAccessor || (given & HAS_VALUE) !== 0) &&
			isRead(error, name) &&
			isChange() &&
			claim(error, `\`${showKey(name)}\``)
		) {
			return run();
		}
		return plainly(error, run);
	},
	has(error, name) {
		const key = runtime.toKey(name);
		if (runtime.getOwn(error, key)) return true;
		const above = runtime.getPrototype(error);
		return above !== null && runtime.has(above, key);
	},
	get(error, name, receiver) {
		const key = runtime.toKey(name);
		if (runtime.getOwn(error, key)) {
			const held = runtime.foundValue();
			if ((runtime.foundFlags() & ACCESSOR) === 0) return held;
			const getter = runtime.getterOf(held);
			return getter === undefined ? undefined : runtime.call(getter, receiver);
		}
		const above = runtime.getPrototype(error);
		return above === null ? undefined : runtime.getFrom(above, key, receiver);
	},
	set(error, name, value, receiver) {
		const key = runtime.toKey(name);
		let above = null;
		if (runtime.getOwn(error, key)) {
			const held = runtime.foundValue();
			const flags = runtime.foundFlags();
			if ((flags & ACCESSOR) !== 0) {
				const setter = runtime.setterOf(held);
				if (setter === undefined) return false;
				runtime.call(setter, receiver, value);
				return true;
			}
			if ((flags & WRITABLE) === 0) return false;
		} else {
			above = runtime.getPrototype(error);
		}
		// Nothing more is found above an object without a prototype.
		return runtime.setFrom(
			above === null ? runtime.newObject(null, 0) : above,
			key,
			value,
			receiver
		);
	},
	remove(error, name) {
		const key = runtime.toKey(name);
		const run = () => runtime.remove(error, key);
		return isRead(error, name) &&
			runtime.getOwn(error, key) &&
			claim(error, `\`${showKey(name)}\``)
			? run()
			: plainly(error, run);
	},
	keys: (error) => plainly(error, () => runtime.ownKeys(error)),
	getPrototype: (error) => plainly(error, () => runtime.getPrototype(error)),
	setPrototype(error, parent) {
		const run = () => runtime.setPrototype(error, parent);
		return runtime.getPrototype(error) !== parent &&
			claim(error, "the prototype")
			? run()
			: plainly(error, run);
	},
	isExtensible: (error) => plainly(error, () => runtime.isExtensible(error)),
	preventExtensions: (error) =>
		plainly(error, () => runtime.preventExtensions(error))
};
defineExotic(CLASS_ERROR, errorMethods);

/**
 * @param {unknown} value what was thrown
 * @returns {number} where strict code has it still, `0` when it has it no longer
 */
const placeOf = (value) => {
	if (pendingAddress !== 0 && pending === value) {
		return runtime.isSharedError(pendingAddress) ? pendingAddress : 0;
	}
	if (runtime.countHeld(places) === 0) return 0;
	const address = runtime.getHeld(places, value);
	return !runtime.isHole(address) &&
		runtime.isSharedError(address) &&
		runtime.getHeld(crossed, address) === value
		? address
		: 0;
};

/**
 * @param {number} address where strict code had an error
 * @param {unknown} value what it is here
 * @returns {void}
 */
const forget = (address, value) => {
	runtime.deleteHeld(crossed, address);
	if (runtime.getHeld(places, value) !== address) return;
	runtime.deleteHeld(places, value);
	if (isGuarded(value)) runtime.guard(value, false);
};

/**
 * Lets go of each error strict code let go of.
 * @returns {void}
 */
const sweepCrossed = () => {
	const gone = [];
	const cursor = runtime.newCursor(crossed);
	while (runtime.moveCursor(cursor)) {
		const address = runtime.cursorKey(cursor);
		if (!runtime.isSharedError(address)) runtime.push(gone, address);
	}
	for (let i = 0; i < gone.length; i++) {
		forget(gone[i], runtime.getHeld(crossed, gone[i]));
	}
	const left = runtime.countHeld(crossed) * 2;
	crossedLimit = left < 8 ? 8 : left;
};

/**
 * @param {number} address where strict code has an error
 * @returns {unknown} what it is here
 */
const sharedAt = (address) =>
	pendingAddress === address ? pending : runtime.getHeld(crossed, address);

/**
 * Notes an error both sides have while dynamic code runs.
 * @param {number} address where strict code has it
 * @param {unknown} value what it is here
 * @returns {void}
 */
const note = (address, value) => {
	if (runtime.countHeld(crossed) >= crossedLimit) sweepCrossed();
	runtime.setHeld(crossed, address, value);
	runtime.setHeld(places, value, address);
	if (isGuarded(value)) runtime.guard(value, true);
};

runtime.STRICT_CROSSED((address, what, value) => {
	if (what === STORED || what === KEPT) {
		// Another may have been there, which strict code let go of.
		if (runtime.countHeld(crossed) > 0 && runtime.hasHeld(crossed, address)) {
			forget(address, runtime.getHeld(crossed, address));
		}
		pendingAddress = what === STORED ? address : 0;
		pending = what === STORED ? value : undefined;
		if (what === KEPT) note(address, value);
		return value;
	}
	const found = sharedAt(address);
	if (pendingAddress === address) {
		pendingAddress = 0;
		pending = undefined;
		if (what !== LEFT) note(address, found);
	} else if (what === LEFT) {
		forget(address, found);
	}
	return found;
});

runtime.STRICT_THROWN((number, made, fields, isBare, parent) => {
	while (thrown.length <= number) runtime.push(thrown, undefined);
	thrown[number] = { prototype: made.prototype, fields, isBare, parent };
	// A class of another file, which may come later.
	for (let i = 0; i < thrown.length; i++) {
		const own = thrown[i];
		if (own === undefined || own.parent === -1) continue;
		const above = thrown[own.parent];
		if (above !== undefined) {
			runtime.setPrototype(own.prototype, above.prototype);
			own.parent = -1;
		}
	}
});

runtime.STRICT_TELL((value) => {
	runtime.push(told, value);
});

runtime.STRICT_TOLD((at, place) => {
	const error = described;
	const { fields } = thrown[place];
	if (at === fields.length - 1) described = undefined;
	return error[fields[at].name];
});

/**
 * @param {string} message its message
 * @returns {Error} the error strict code told of, with its class and its fields
 */
const makeTold = (message) => {
	const values = told;
	told = [];
	const { prototype, fields, isBare } = thrown[values[0]];
	const error = isBare ? new Error() : new Error(message);
	runtime.setPrototype(error, prototype);
	let at = 1;
	for (let i = 0; i < fields.length; i++) {
		const { name, refused: why } = fields[i];
		if (why !== undefined) {
			Object.defineProperty(error, name, {
				configurable: true,
				enumerable: true,
				get() {
					throw new TypeError(why);
				},
				set() {
					throw new TypeError(why);
				}
			});
		} else {
			error[name] = name === "message" ? message : values[at++];
		}
	}
	return error;
};

/**
 * @param {object} value what is thrown
 * @returns {number} the number of the class of strict code's it is of, `-1` for none
 */
const thrownAs = (value) => {
	if (thrown.length === 0) return -1;
	let above = runtime.getPrototype(value);
	while (above !== null) {
		for (let i = 0; i < thrown.length; i++) {
			const own = thrown[i];
			if (own !== undefined && own.prototype === above) return i;
		}
		above = runtime.getPrototype(above);
	}
	return -1;
};

runtime.STRICT_ERROR((name, message) => {
	if (told.length > 0) return makeTold(message);
	switch (name) {
		case "Error":
			return new Error(message);
		case "RangeError":
			return new RangeError(message);
		case "SyntaxError":
			return new SyntaxError(message);
		case "TypeError":
			return new TypeError(message);
		case "URIError":
			return new URIError(message);
		default: {
			const error = new Error(message);
			error.name = name;
			return error;
		}
	}
});

/**
 * @param {Error} error an error both sides have
 * @param {string} name a field strict code reads of it
 * @returns {boolean} whether a program may write it, and runs no code by that
 */
const isOpen = (error, name) =>
	runtime.getOwn(error, runtime.toKey(name))
		? (runtime.foundFlags() & (ACCESSOR | WRITABLE)) === WRITABLE
		: runtime.isExtensible(error);

/**
 * @param {Error} error an error both sides have
 * @returns {boolean} whether strict code may change each field it reads of it
 */
const isChangeable = (error) => {
	if (
		!isGuarded(error) ||
		!isOpen(error, "message") ||
		!isOpen(error, "name")
	) {
		return false;
	}
	const place = thrownAs(error);
	if (place === -1) return true;
	const { fields } = thrown[place];
	for (let i = 0; i < fields.length; i++) {
		if (fields[i].refused === undefined && !isOpen(error, fields[i].name)) {
			return false;
		}
	}
	return true;
};

runtime.STRICT_CHANGED((address, name, message) => {
	const error = sharedAt(address);
	if (name === undefined) return isChangeable(error);
	const values = told;
	told = [];
	const write = (/** @type {string} */ field, /** @type {unknown} */ value) => {
		const key = runtime.toKey(field);
		if (!runtime.sameValue(runtime.getFrom(error, key, error), value)) {
			const run = () => runtime.setFrom(error, key, value, error);
			if (pendingAddress === address) run();
			else plainly(error, run);
		}
	};
	write("message", message);
	write("name", name);
	if (values.length === 0) return true;
	const { fields } = thrown[values[0]];
	let at = 1;
	for (let i = 0; i < fields.length; i++) {
		const { name: field, refused: why } = fields[i];
		if (why === undefined && field !== "message") write(field, values[at++]);
	}
	return true;
});

runtime.STRICT_DESCRIBE((value, part) => {
	if (part === NAME) {
		const address = placeOf(value);
		if (address !== 0) return address;
	}
	if (!runtime.isObject(value) || runtime.classOf(value) !== CLASS_ERROR) {
		return part === NAME ? "Error" : showPlain(value);
	}
	if (part === NAME) {
		const place = thrownAs(value);
		if (place !== -1) {
			described = value;
			// No name has a line break: see `strict$make`.
			return `\n${place}`;
		}
	}
	try {
		const found = part === NAME ? value.name : value.message;
		if (typeof found === "string") return found;
	} catch (_err) {
		// An accessor of the program's, whose own error would hide this one.
	}
	return part === NAME ? "Error" : "";
});
