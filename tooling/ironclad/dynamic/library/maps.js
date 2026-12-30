/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Map` and `Set`: what each holds is a collection of the runtime
 * (`collections.js`), its first internal slot.
 */

const {
	HIDDEN,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError, TypeError, showPlain } = require("./errors");
const { checkCallable, defineTag, iteratorPrototype } = require("./iterators");

const CLASS_MAP = 52;
const CLASS_SET = 53;
const CLASS_MAP_ITERATOR = 54;
const CLASS_SET_ITERATOR = 55;
const MAP_PROTOTYPE = 174;
const SET_PROTOTYPE = 175;

const mapPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
const setPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.MAP_PROTOTYPE(mapPrototype);
runtime.SET_PROTOTYPE(setPrototype);

/**
 * @param {unknown} value `this` of a method
 * @param {number} kind the class it must have
 * @param {string} name the method, for the message
 * @returns {object} the collection it holds
 */
const heldOf = (value, kind, name) => {
	if (runtime.classOf(value) !== kind) {
		throw new TypeError(
			`Method ${name} called on incompatible receiver ${showPlain(value)}`
		);
	}
	return runtime.dataOf(value);
};

/**
 * @param {unknown} newTarget `new.target` of a constructor
 * @param {string} name its name
 * @returns {void}
 */
const checkNew = (newTarget, name) => {
	if (newTarget === undefined) {
		throw new TypeError(`Constructor ${name} requires 'new'`);
	}
};

/**
 * @param {object} target a new collection's object
 * @param {string} name the method its constructor adds with
 * @returns {Function} that method
 */
const adderOf = (target, name) => {
	const adder = target[name];
	if (!runtime.isCallable(adder)) {
		throw new TypeError(
			`'${showPlain(adder)}' returned for property '${name}' of object '${showPlain(target)}' is not a function`
		);
	}
	return adder;
};

/**
 * `AddEntriesFromIterable`.
 * @param {object} target a new `Map` or `WeakMap`
 * @param {Iterable<unknown>} iterable its entries
 * @param {Function} original the class's own `set`
 * @param {(key: unknown, value: unknown) => void} add what adds as that one does
 * @returns {void}
 */
const addEntries = (target, iterable, original, add) => {
	const adder = adderOf(target, "set");
	for (const entry of iterable) {
		if (!runtime.isObject(entry)) {
			throw new TypeError(
				`Iterator value ${showPlain(entry)} is not an entry object`
			);
		}
		const key = entry[0];
		const value = entry[1];
		if (adder === original) add(key, value);
		else runtime.call(adder, target, key, value);
	}
};

/**
 * @param {object} prototype the prototype of some iterators
 * @param {number} kind their class
 * @param {string} name what they are called
 * @returns {(collection: object, gives: number) => object} makes one, which gives keys (`0`), values (`1`) or both (`2`)
 */
const makeIteratorClass = (prototype, kind, name) => {
	defineMethods(prototype, {
		next() {
			const cursor = heldOf(this, kind, `${name}.prototype.next`);
			if (!runtime.moveCursor(cursor)) return { value: undefined, done: true };
			const gives = runtime.extraOf(this);
			return {
				value:
					gives === 0
						? runtime.cursorKey(cursor)
						: gives === 1
							? runtime.cursorValue(cursor)
							: [runtime.cursorKey(cursor), runtime.cursorValue(cursor)],
				done: false
			};
		}
	});
	defineTag(prototype, name);
	return (collection, gives) => {
		const iterator = runtime.newObject(prototype, kind);
		runtime.setData(iterator, runtime.newCursor(collection));
		runtime.setExtra(iterator, gives);
		return iterator;
	};
};

const mapIteratorPrototype = runtime.newObject(iteratorPrototype, 0);
const newMapIterator = makeIteratorClass(
	mapIteratorPrototype,
	CLASS_MAP_ITERATOR,
	"Map Iterator"
);
// A set's entry holds its key as the value too.
const setIteratorPrototype = runtime.newObject(iteratorPrototype, 0);
const newSetIterator = makeIteratorClass(
	setIteratorPrototype,
	CLASS_SET_ITERATOR,
	"Set Iterator"
);

// What `for…of` compares with, to go through a collection without `next`.
runtime.MAP_ITERATOR_PROTOTYPE(mapIteratorPrototype);
runtime.MAP_ITERATOR_NEXT(mapIteratorPrototype.next);
runtime.SET_ITERATOR_PROTOTYPE(setIteratorPrototype);
runtime.SET_ITERATOR_NEXT(setIteratorPrototype.next);
runtime.ITERATOR_SELF(iteratorPrototype[runtime.SYMBOL_ITERATOR()]);

/**
 * @param {object} collection what a `Map` or `Set` holds
 * @param {object} object the `Map` or `Set`
 * @param {Function} callback what is called for each entry
 * @param {unknown} receiver its `this`
 * @returns {void}
 */
const forEachOf = (collection, object, callback, receiver) => {
	checkCallable(callback);
	const cursor = runtime.newCursor(collection);
	while (runtime.moveCursor(cursor)) {
		runtime.call(
			callback,
			receiver,
			runtime.cursorValue(cursor),
			runtime.cursorKey(cursor),
			object
		);
	}
};

// `Map`

defineMethods(mapPrototype, {
	get(key) {
		const held = runtime.getHeld(
			heldOf(this, CLASS_MAP, "Map.prototype.get"),
			key
		);
		return runtime.isHole(held) ? undefined : held;
	},
	set(key, value) {
		runtime.setHeld(heldOf(this, CLASS_MAP, "Map.prototype.set"), key, value);
		return this;
	},
	has(key) {
		return runtime.hasHeld(heldOf(this, CLASS_MAP, "Map.prototype.has"), key);
	},
	delete(key) {
		return runtime.deleteHeld(
			heldOf(this, CLASS_MAP, "Map.prototype.delete"),
			key
		);
	},
	clear() {
		runtime.clearHeld(heldOf(this, CLASS_MAP, "Map.prototype.clear"));
	},
	entries() {
		return newMapIterator(heldOf(this, CLASS_MAP, "Map.prototype.entries"), 2);
	},
	forEach(callback, receiver = undefined) {
		forEachOf(
			heldOf(this, CLASS_MAP, "Map.prototype.forEach"),
			this,
			callback,
			receiver
		);
	},
	getOrInsert(key, value) {
		const map = heldOf(this, CLASS_MAP, "Map.prototype.getOrInsert");
		const held = runtime.getHeld(map, key);
		if (!runtime.isHole(held)) return held;
		runtime.setHeld(map, key, value);
		return value;
	},
	getOrInsertComputed(key, callback) {
		const map = heldOf(this, CLASS_MAP, "Map.prototype.getOrInsertComputed");
		checkCallable(callback);
		const held = runtime.getHeld(map, key);
		if (!runtime.isHole(held)) return held;
		const value = runtime.call(callback, undefined, key === 0 ? 0 : key);
		runtime.setHeld(map, key, value);
		return value;
	},
	keys() {
		return newMapIterator(heldOf(this, CLASS_MAP, "Map.prototype.keys"), 0);
	},
	get size() {
		return runtime.countHeld(heldOf(this, CLASS_MAP, "get Map.prototype.size"));
	},
	values() {
		return newMapIterator(heldOf(this, CLASS_MAP, "Map.prototype.values"), 1);
	}
});
defineTag(mapPrototype, "Map");
defineValue(
	mapPrototype,
	runtime.SYMBOL_ITERATOR(),
	mapPrototype.entries,
	HIDDEN
);

runtime.MAP_ENTRIES(mapPrototype.entries);
runtime.MAP_GET(mapPrototype.get);
runtime.MAP_HAS(mapPrototype.has);
runtime.MAP_SET(mapPrototype.set);
runtime.getOwn(mapPrototype, runtime.toKey("size"));
runtime.MAP_SIZE(runtime.getterOf(runtime.foundValue()));

const mapSet = mapPrototype.set;

const MapClass = defineConstructor(
	"Map",
	0,
	function (iterable) {
		checkNew(new.target, "Map");
		const map = runtime.createFrom(new.target, MAP_PROTOTYPE, CLASS_MAP);
		const held = runtime.newCollection(false);
		runtime.setData(map, held);
		if (iterable !== undefined && iterable !== null) {
			addEntries(map, iterable, mapSet, (key, value) => {
				runtime.setHeld(held, key, value);
			});
		}
		return map;
	},
	mapPrototype
);

defineMethods(MapClass, {
	groupBy(items, callback) {
		if (items === undefined || items === null) {
			throw new TypeError(`${items} is not iterable`);
		}
		checkCallable(callback);
		const held = runtime.newCollection(false);
		let index = 0;
		for (const item of items) {
			const key = runtime.call(callback, undefined, item, index++);
			const group = runtime.getHeld(held, key);
			if (runtime.isHole(group)) runtime.setHeld(held, key, [item]);
			else runtime.push(group, item);
		}
		const map = runtime.newObject(mapPrototype, CLASS_MAP);
		runtime.setData(map, held);
		return map;
	},
	get [runtime.SYMBOL_SPECIES()]() {
		return this;
	}
});

// `Set`

/**
 * What a method of `Set.prototype` needs of the set it is given.
 * @typedef {object} SetRecord
 * @property {object} target the object
 * @property {number} size how many keys it says it has
 * @property {Function} has its `has`
 * @property {Function} keys its `keys`
 */

/**
 * `GetSetRecord`.
 * @param {unknown} value what a method is given
 * @param {string} name the method's name
 * @returns {SetRecord} its parts
 */
const recordOf = (value, name) => {
	if (!runtime.isObject(value)) {
		throw new TypeError(`Set.prototype.${name} argument must be an object`);
	}
	const count = runtime.toNumber(value.size);
	if (count !== count) {
		throw new TypeError("The .size property is NaN");
	}
	const size = runtime.toInteger(count);
	if (size < 0) throw new RangeError(`'${size}' is an invalid size`);
	const { has } = value;
	if (!runtime.isCallable(has)) {
		throw new TypeError("The 'has' property must be a function");
	}
	const { keys } = value;
	if (!runtime.isCallable(keys)) {
		throw new TypeError("The 'keys' property must be a function");
	}
	return { target: value, size, has, keys };
};

/**
 * @param {SetRecord} other a set
 * @returns {object} the record of the iterator of its keys
 */
const iterateKeys = (other) =>
	runtime.iteratorOf(runtime.call(other.keys, other.target));

/**
 * @param {SetRecord} other a set
 * @param {unknown} key a key
 * @returns {boolean} whether it says it has it
 */
const isIn = (other, key) =>
	runtime.toBoolean(runtime.call(other.has, other.target, key));

/**
 * @param {object} held a collection
 * @returns {object} a copy of it
 */
const copyOf = (held) => {
	const copy = runtime.newCollection(false);
	const cursor = runtime.newCursor(held);
	while (runtime.moveCursor(cursor)) {
		const key = runtime.cursorKey(cursor);
		runtime.setHeld(copy, key, key);
	}
	return copy;
};

/**
 * @param {object} held a collection whose values are its keys
 * @returns {Set<unknown>} a set of it
 */
const newSet = (held) => {
	const set = runtime.newObject(setPrototype, CLASS_SET);
	runtime.setData(set, held);
	return set;
};

/**
 * @param {object} held a set's collection
 * @param {unknown} key what goes in it
 * @returns {void}
 */
const addKey = (held, key) => {
	// `-0` is held as `0`.
	const kept = key === 0 ? 0 : key;
	runtime.setHeld(held, kept, kept);
};

defineMethods(setPrototype, {
	has(key) {
		return runtime.hasHeld(heldOf(this, CLASS_SET, "Set.prototype.has"), key);
	},
	add(key) {
		addKey(heldOf(this, CLASS_SET, "Set.prototype.add"), key);
		return this;
	},
	delete(key) {
		return runtime.deleteHeld(
			heldOf(this, CLASS_SET, "Set.prototype.delete"),
			key
		);
	},
	clear() {
		runtime.clearHeld(heldOf(this, CLASS_SET, "Set.prototype.clear"));
	},
	entries() {
		return newSetIterator(heldOf(this, CLASS_SET, "Set.prototype.entries"), 2);
	},
	forEach(callback, receiver = undefined) {
		forEachOf(
			heldOf(this, CLASS_SET, "Set.prototype.forEach"),
			this,
			callback,
			receiver
		);
	},
	get size() {
		return runtime.countHeld(heldOf(this, CLASS_SET, "get Set.prototype.size"));
	},
	values() {
		return newSetIterator(heldOf(this, CLASS_SET, "Set.prototype.values"), 0);
	},
	union(value) {
		const held = heldOf(this, CLASS_SET, "Set.prototype.union");
		const keys = iterateKeys(recordOf(value, "union"));
		const result = copyOf(held);
		for (;;) {
			const key = runtime.stepIterator(keys);
			if (runtime.isHole(key)) return newSet(result);
			addKey(result, key);
		}
	},
	intersection(value) {
		const held = heldOf(this, CLASS_SET, "Set.prototype.intersection");
		const other = recordOf(value, "intersection");
		const result = runtime.newCollection(false);
		if (runtime.countHeld(held) <= other.size) {
			const cursor = runtime.newCursor(held);
			while (runtime.moveCursor(cursor)) {
				const key = runtime.cursorKey(cursor);
				if (isIn(other, key)) addKey(result, key);
			}
			return newSet(result);
		}
		const keys = iterateKeys(other);
		for (;;) {
			const key = runtime.stepIterator(keys);
			if (runtime.isHole(key)) return newSet(result);
			if (runtime.hasHeld(held, key)) addKey(result, key);
		}
	},
	difference(value) {
		const held = heldOf(this, CLASS_SET, "Set.prototype.difference");
		const other = recordOf(value, "difference");
		if (runtime.countHeld(held) <= other.size) {
			const result = copyOf(held);
			// Of the copy, as asking the other one may change this set.
			const cursor = runtime.newCursor(result);
			while (runtime.moveCursor(cursor)) {
				const key = runtime.cursorKey(cursor);
				if (isIn(other, key)) runtime.deleteHeld(result, key);
			}
			return newSet(result);
		}
		const keys = iterateKeys(other);
		const result = copyOf(held);
		for (;;) {
			const key = runtime.stepIterator(keys);
			if (runtime.isHole(key)) return newSet(result);
			runtime.deleteHeld(result, key);
		}
	},
	symmetricDifference(value) {
		const held = heldOf(this, CLASS_SET, "Set.prototype.symmetricDifference");
		const keys = iterateKeys(recordOf(value, "symmetricDifference"));
		const result = copyOf(held);
		for (;;) {
			const key = runtime.stepIterator(keys);
			if (runtime.isHole(key)) return newSet(result);
			if (runtime.hasHeld(held, key)) runtime.deleteHeld(result, key);
			else addKey(result, key);
		}
	},
	isSubsetOf(value) {
		const held = heldOf(this, CLASS_SET, "Set.prototype.isSubsetOf");
		const other = recordOf(value, "isSubsetOf");
		if (runtime.countHeld(held) > other.size) return false;
		const cursor = runtime.newCursor(held);
		while (runtime.moveCursor(cursor)) {
			if (!isIn(other, runtime.cursorKey(cursor))) return false;
		}
		return true;
	},
	isSupersetOf(value) {
		const held = heldOf(this, CLASS_SET, "Set.prototype.isSupersetOf");
		const other = recordOf(value, "isSupersetOf");
		if (runtime.countHeld(held) < other.size) return false;
		const keys = iterateKeys(other);
		for (;;) {
			const key = runtime.stepIterator(keys);
			if (runtime.isHole(key)) return true;
			if (!runtime.hasHeld(held, key)) {
				runtime.closeIterator(keys, 1);
				return false;
			}
		}
	},
	isDisjointFrom(value) {
		const held = heldOf(this, CLASS_SET, "Set.prototype.isDisjointFrom");
		const other = recordOf(value, "isDisjointFrom");
		if (runtime.countHeld(held) <= other.size) {
			const cursor = runtime.newCursor(held);
			while (runtime.moveCursor(cursor)) {
				if (isIn(other, runtime.cursorKey(cursor))) return false;
			}
			return true;
		}
		const keys = iterateKeys(other);
		for (;;) {
			const key = runtime.stepIterator(keys);
			if (runtime.isHole(key)) return true;
			if (runtime.hasHeld(held, key)) {
				runtime.closeIterator(keys, 1);
				return false;
			}
		}
	}
});
defineTag(setPrototype, "Set");
defineValue(setPrototype, "keys", setPrototype.values, HIDDEN);
defineValue(
	setPrototype,
	runtime.SYMBOL_ITERATOR(),
	setPrototype.values,
	HIDDEN
);

runtime.SET_VALUES(setPrototype.values);
runtime.SET_ADD(setPrototype.add);
runtime.SET_HAS(setPrototype.has);
runtime.getOwn(setPrototype, runtime.toKey("size"));
runtime.SET_SIZE(runtime.getterOf(runtime.foundValue()));

const setAdd = setPrototype.add;

const SetClass = defineConstructor(
	"Set",
	0,
	function (iterable) {
		checkNew(new.target, "Set");
		const set = runtime.createFrom(new.target, SET_PROTOTYPE, CLASS_SET);
		const held = runtime.newCollection(false);
		runtime.markSet(held);
		runtime.setData(set, held);
		if (iterable !== undefined && iterable !== null) {
			const adder = adderOf(set, "add");
			for (const key of iterable) {
				if (adder === setAdd) addKey(held, key);
				else runtime.call(adder, set, key);
			}
		}
		return set;
	},
	setPrototype
);

defineMethods(SetClass, {
	get [runtime.SYMBOL_SPECIES()]() {
		return this;
	}
});

module.exports = {
	MapClass,
	SetClass,
	addEntries,
	adderOf,
	checkNew,
	heldOf
};
