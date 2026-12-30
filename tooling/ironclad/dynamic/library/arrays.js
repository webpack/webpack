/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Array` and its prototype. A method first asks whether the array is fast
 * (`arrays.js` of the runtime), so that no step of it is seen, and otherwise
 * takes the specification's steps one by one.
 */

const {
	CONFIGURABLE,
	HIDDEN,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError, TypeError, showPlain } = require("./errors");
const {
	checkCallable,
	closeQuietly,
	newArrayIterator
} = require("./iterators");

const CLASS_ARRAY = 1;
const ARRAY_PROTOTYPE = 2;
const MAXIMUM_LENGTH = 4294967295;
const MAXIMUM_INTEGER = 9007199254740991;

const NAMED_METHODS =
	" concat every filter find findIndex findLast findLastIndex forEach indexOf map reduce reduceRight some ";

const prototype = runtime.ARRAY_PROTOTYPE();

/**
 * @param {unknown} value `this` of a method
 * @param {string} name the method's name
 * @returns {object} it as an object
 */
const toObject = (value, name) => {
	if (value === undefined || value === null) {
		// V8 names only the methods it has for more than arrays.
		throw new TypeError(
			runtime.findText(NAMED_METHODS, ` ${name} `, 0) === -1
				? "Cannot convert undefined or null to object"
				: `Array.prototype.${name} called on null or undefined`
		);
	}
	return runtime.toObject(value);
};

/**
 * @param {unknown} value an index a method is given, from the end when negative
 * @param {number} length the array's length
 * @param {number} missing what it is when `undefined`
 * @returns {number} the index it means, within the array
 */
const toIndex = (value, length, missing) => {
	if (value === undefined) return missing;
	const relative = runtime.toInteger(value);
	if (relative < 0) return relative + length < 0 ? 0 : relative + length;
	return relative > length ? length : relative;
};

// Its place among the intrinsics.
const ARRAY_CONSTRUCTOR = 170;

/**
 * `ArrayCreate`.
 * @param {number} length its length
 * @returns {unknown[]} a new array of holes
 */
const newArray = (length) => {
	if (length > MAXIMUM_LENGTH) throw new RangeError("Invalid array length");
	return runtime.newArrayOf(length);
};

/**
 * `ArraySpeciesCreate`.
 * @param {object} original what a method was called on
 * @param {number} length the new array's length
 * @returns {object} what the method puts its results in
 */
const newSpecies = (original, length) => {
	if (!runtime.isArray(original) || runtime.hasPlainSpecies(original)) {
		return newArray(length);
	}
	let constructor = original.constructor;
	if (
		runtime.isConstructor(constructor) &&
		constructor !== runtime.ARRAY_CONSTRUCTOR() &&
		constructor ===
			runtime.intrinsicOf(runtime.realmOf(constructor), ARRAY_CONSTRUCTOR)
	) {
		// Another realm's own `Array` makes this one's arrays.
		constructor = undefined;
	}
	if (runtime.isObject(constructor)) {
		constructor = constructor[runtime.SYMBOL_SPECIES()];
		if (constructor === null) constructor = undefined;
	}
	if (constructor === undefined) return newArray(length);
	if (!runtime.isConstructor(constructor)) {
		throw new TypeError(
			"object.constructor[Symbol.species] is not a constructor"
		);
	}
	return runtime.construct(constructor, constructor, length);
};

/**
 * @param {unknown} value what is given for a length
 * @returns {void}
 */
const checkSafe = (value) => {
	if (value > MAXIMUM_INTEGER) {
		throw new TypeError(
			"Invalid array length: it is past the largest safe integer"
		);
	}
};

/**
 * @param {unknown} constructor `this` of `Array.from` or `Array.of`
 * @param {number} length the length it is given, `-1` for none
 * @returns {object} what it makes, an array when it is no constructor
 */
const constructWith = (constructor, length) => {
	if (constructor !== ArrayClass && runtime.isConstructor(constructor)) {
		return length === -1
			? runtime.construct(constructor, constructor)
			: runtime.construct(constructor, constructor, length);
	}
	return newArray(length === -1 ? 0 : length);
};

const ArrayClass = defineConstructor(
	"Array",
	1,
	function (length) {
		const count = runtime.argumentCount();
		const target = new.target;
		const array =
			target === undefined || target === ArrayClass
				? runtime.newArrayOf(0)
				: runtime.createFrom(target, ARRAY_PROTOTYPE, CLASS_ARRAY);
		if (count !== 1) {
			runtime.pushAll(array, count, runtime.argumentsFrom(0));
			return array;
		}
		if (typeof length !== "number") {
			runtime.push(array, length);
			return array;
		}
		if (!(length >= 0 && length <= MAXIMUM_LENGTH && length % 1 === 0)) {
			throw new RangeError("Invalid array length");
		}
		if (runtime.getPrototype(array) === prototype) {
			return runtime.newArrayOf(length);
		}
		array.length = length;
		return array;
	},
	prototype
);
runtime.ARRAY_CONSTRUCTOR(ArrayClass);

/**
 * `Array.fromAsync`, whose loop sees an iterator the program gave and nothing
 * else it could change.
 * @param {unknown} constructor what it was called on
 * @param {unknown} items what is iterated, or an array-like object
 * @param {unknown} mapper what maps each item, or `undefined`
 * @param {unknown} receiver the mapper's `this`
 * @returns {Promise<object>} the array
 */
const collectAsync = async (constructor, items, mapper, receiver) => {
	if (mapper !== undefined) checkCallable(mapper);
	let symbol = runtime.SYMBOL_ASYNC_ITERATOR();
	let method = items[symbol];
	if (method === undefined || method === null) {
		symbol = runtime.SYMBOL_ITERATOR();
		method = items[symbol];
	}
	if (method === undefined || method === null) {
		const list = runtime.toObject(items);
		const length = runtime.lengthOfObject(list);
		const target = constructWith(constructor, length);
		for (let i = 0; i < length; i++) {
			let item = await list[i];
			if (mapper !== undefined) {
				item = await runtime.call(mapper, receiver, item, i);
			}
			runtime.defineElement(target, i, item);
		}
		target.length = length;
		return target;
	}
	checkCallable(method);
	const iterator = runtime.call(method, items);
	if (!runtime.isObject(iterator)) {
		throw new TypeError(
			`Iterator result ${showPlain(iterator)} is not an object`
		);
	}
	// Read before the constructor runs, which might change it.
	const { next } = iterator;
	const target = constructWith(constructor, -1);
	const source = runtime.newObject(null, 0);
	source[symbol] = () => ({
		next: () => runtime.call(next, iterator),
		get return() {
			const close = iterator.return;
			return close === undefined || close === null
				? undefined
				: () => runtime.call(close, iterator);
		}
	});
	let index = 0;
	for await (const item of source) {
		runtime.defineElement(
			target,
			index,
			mapper === undefined
				? item
				: await runtime.call(mapper, receiver, item, index)
		);
		index++;
	}
	target.length = index;
	return target;
};

defineMethods(ArrayClass, {
	isArray(value) {
		return runtime.isArray(value);
	},
	from(items, mapper = undefined, receiver = undefined) {
		if (mapper !== undefined) checkCallable(mapper);
		if (items === undefined || items === null) {
			throw new TypeError(
				`${items === null ? "object null" : items} is not iterable (cannot read property Symbol(Symbol.iterator))`
			);
		}
		const method = items[runtime.SYMBOL_ITERATOR()];
		if (method !== undefined && method !== null) {
			checkCallable(method);
			const target = constructWith(this, -1);
			const iterator = runtime.isPlainlyIterable(items)
				? runtime.startIterator(items)
				: runtime.iteratorOf(runtime.call(method, items));
			let index = 0;
			for (;;) {
				const item = runtime.stepIterator(iterator);
				if (runtime.isHole(item)) break;
				try {
					runtime.defineElement(
						target,
						index,
						mapper === undefined
							? item
							: runtime.call(mapper, receiver, item, index)
					);
				} catch (error) {
					closeQuietly(iterator);
					throw error;
				}
				index++;
			}
			target.length = index;
			return target;
		}
		const list = runtime.toObject(items);
		const length = runtime.lengthOfObject(list);
		const target = constructWith(this, length);
		for (let i = 0; i < length; i++) {
			const item = list[i];
			runtime.defineElement(
				target,
				i,
				mapper === undefined ? item : runtime.call(mapper, receiver, item, i)
			);
		}
		target.length = length;
		return target;
	},
	fromAsync(items, mapper = undefined, receiver = undefined) {
		return collectAsync(this, items, mapper, receiver);
	},
	of() {
		const items = runtime.argumentList(0);
		const target = constructWith(this, items.length);
		for (let i = 0; i < items.length; i++) {
			runtime.defineElement(target, i, items[i]);
		}
		target.length = items.length;
		return target;
	},
	get [runtime.SYMBOL_SPECIES()]() {
		return this;
	}
});
runtime.getOwn(ArrayClass, runtime.SYMBOL_SPECIES());
runtime.SPECIES_GETTER(runtime.getterOf(runtime.foundValue()));

const LONGEST_TEXT = 536870888;
// Shorter than this, an array is read element by element.
const SPARSE_LENGTH = 65536;
const PLAIN = 7;
const ACCESSOR = 8;
const HAS_HOOKS = 16;

/**
 * @param {object} object an array-like object, some elements of which may be a prototype's
 * @param {number} length its length
 * @returns {number[] | undefined} the indexes of the elements it has or inherits, in order; `undefined` when looking for them may run code
 */
const indexesAround = (object, length) => {
	// An object lists its indexes in order, each once.
	const found = runtime.newObject(null, 0);
	for (
		let holder = object;
		holder !== null;
		holder = runtime.getPrototype(holder)
	) {
		if (
			(runtime.objectFlags(holder) & HAS_HOOKS) !== 0 ||
			runtime.isView(holder)
		) {
			return undefined;
		}
		const names = runtime.ownKeys(holder);
		for (let i = 0; i < names.length; i++) {
			const key = runtime.toKey(names[i]);
			if (typeof key !== "number") break;
			if (key >= length) continue;
			runtime.getOwn(holder, key);
			if ((runtime.foundFlags() & ACCESSOR) !== 0) return undefined;
			runtime.defineData(found, key, true, PLAIN);
		}
	}
	const indexes = runtime.ownKeys(found);
	for (let i = 0; i < indexes.length; i++) {
		indexes[i] = runtime.toKey(indexes[i]);
	}
	return indexes;
};

/**
 * @param {object} object an array-like object
 * @param {number} length its length
 * @returns {number[] | undefined} the indexes of the elements it has where only those need reading, in order
 */
const indexesOf = (object, length) => {
	if (length < SPARSE_LENGTH || runtime.isFast(object)) return undefined;
	const indexes = runtime.elementIndexes(object);
	return runtime.isHole(indexes) ? indexesAround(object, length) : indexes;
};

// The arrays `join` is at work on, as one that holds itself is empty there.
const joined = [];

/**
 * @param {object} object what is joined
 * @param {string} separator what goes between two elements
 * @param {(item: unknown) => unknown=} convert what gives an element's text, itself without
 * @returns {string} the string
 */
const joinSlowly = (object, separator, convert = undefined) => {
	const depth = joined.length;
	for (let i = 0; i < depth; i++) if (joined[i] === object) return "";
	const length = runtime.lengthOfObject(object);
	const between = separator === undefined ? "," : `${separator}`;
	// The class V8 throws here, unlike for the text's own length.
	if (length > MAXIMUM_LENGTH) throw new TypeError("Invalid array length");
	if (between.length * (length - 1) > LONGEST_TEXT) {
		throw new RangeError("Invalid string length");
	}
	runtime.push(joined, object);
	try {
		let text = "";
		// How many separators wait for an element, or the end.
		let waiting = 0;
		for (let i = 0; i < length; i++) {
			const item = object[i];
			if (i > 0) waiting++;
			if (item !== undefined && item !== null) {
				if (waiting > 0) text += runtime.repeatText(between, waiting);
				waiting = 0;
				text += `${convert === undefined ? item : convert(item)}`;
			}
		}
		if (waiting > 0) text += runtime.repeatText(between, waiting);
		return text;
	} finally {
		joined.length = depth;
	}
};

/**
 * @param {object} object what a method was called on
 * @param {unknown} callback what it is given
 * @param {unknown} receiver the callback's `this`
 * @param {number} from the first index asked for
 * @param {number} step `1` or `-1`
 * @param {boolean} isIndex whether the index is wanted, not the element
 * @returns {unknown} the first element the callback says yes to, or its index
 */
const findWith = (object, callback, receiver, from, step, isIndex) => {
	const length = runtime.lengthOfObject(object);
	checkCallable(callback);
	for (
		let i = from === 0 ? 0 : length - 1;
		step === 1 ? i < length : i >= 0;
		i += step
	) {
		const item = object[i];
		if (runtime.call(callback, receiver, item, i, object)) {
			return isIndex ? i : item;
		}
	}
	return isIndex ? -1 : undefined;
};

/**
 * `FlattenIntoArray`.
 * @param {object} target where the elements go
 * @param {object} source where they are
 * @param {number} length how many there are
 * @param {number} start the first free place
 * @param {number} depth how deep to go into arrays
 * @returns {number} the next free place
 */
const flatten = (target, source, length, start, depth) => {
	let at = start;
	for (let i = 0; i < length; i++) {
		const item = runtime.elementAt(source, i);
		if (runtime.isHole(item)) continue;
		if (depth > 0 && runtime.isArray(item)) {
			at = flatten(target, item, runtime.lengthOfObject(item), at, depth - 1);
		} else {
			checkSafe(at + 1);
			runtime.defineElement(target, at++, item);
		}
	}
	return at;
};

/**
 * @param {unknown[]} list values the program cannot reach
 * @param {((first: unknown, second: unknown) => unknown) | undefined} comparator what orders them
 * @returns {number} how many come before the `undefined` ones, which are last
 */
const sortList = (list, comparator) => {
	const values = [];
	for (let i = 0; i < list.length; i++) {
		if (list[i] !== undefined) runtime.push(values, list[i]);
	}
	let keys;
	if (comparator === undefined) {
		for (let i = 0; i < values.length; i++) {
			if (typeof values[i] !== "string") keys = [];
		}
		if (keys !== undefined) {
			for (let i = 0; i < values.length; i++) {
				runtime.push(keys, `${values[i]}`);
			}
		}
	}
	runtime.sortValues(values, keys, comparator);
	const count = values.length;
	for (let i = 0; i < count; i++) list[i] = values[i];
	for (let i = count; i < list.length; i++) list[i] = undefined;
	return count;
};

/**
 * @param {unknown} comparator what a sort is given
 * @returns {void}
 */
const checkComparator = (comparator) => {
	if (comparator !== undefined && !runtime.isCallable(comparator)) {
		throw new TypeError(
			`The comparison function must be either a function or undefined: ${showPlain(comparator)}`
		);
	}
};

/**
 * @param {object} object an object
 * @param {number} from the index to copy from
 * @param {number} to the index to copy to, removed for a hole
 * @returns {void}
 */
const moveElement = (object, from, to) => {
	const item = runtime.elementAt(object, from);
	if (runtime.isHole(item)) delete object[to];
	else object[to] = item;
};

/**
 * @param {object} object what is read
 * @param {number} length how many elements
 * @returns {unknown[]} a new array of them, holes read as `undefined`
 */
const copyOf = (object, length) => {
	const list = newArray(length);
	for (let i = 0; i < length; i++) runtime.defineElement(list, i, object[i]);
	return list;
};

defineMethods(prototype, {
	at(index) {
		const object = toObject(this, "at");
		const length = runtime.lengthOfObject(object);
		const relative = runtime.toInteger(index);
		const at = relative < 0 ? length + relative : relative;
		return at < 0 || at >= length ? undefined : object[at];
	},
	concat(_item) {
		const object = toObject(this, "concat");
		const items = runtime.argumentList(0);
		const target = newSpecies(object, 0);
		let length = 0;
		for (let i = -1; i < items.length; i++) {
			const item = i === -1 ? object : items[i];
			let isSpread = false;
			if (runtime.isObject(item)) {
				const spreads = item[runtime.SYMBOL_IS_CONCAT_SPREADABLE()];
				isSpread =
					spreads === undefined
						? runtime.isArray(item)
						: runtime.toBoolean(spreads);
			}
			if (!isSpread) {
				checkSafe(length + 1);
				runtime.defineElement(target, length++, item);
				continue;
			}
			if (
				runtime.isFast(item) &&
				runtime.isFast(target) &&
				target.length === length
			) {
				runtime.appendElements(target, item);
				length = target.length;
				continue;
			}
			const count = runtime.lengthOfObject(item);
			checkSafe(length + count);
			const indexes = indexesOf(item, count);
			if (indexes !== undefined) {
				for (let j = 0; j < indexes.length; j++) {
					runtime.defineElement(target, length + indexes[j], item[indexes[j]]);
				}
				length += count;
				continue;
			}
			for (let j = 0; j < count; j++) {
				const held = runtime.elementAt(item, j);
				if (!runtime.isHole(held)) {
					runtime.defineElement(target, length + j, held);
				}
			}
			length += count;
		}
		target.length = length;
		return target;
	},
	copyWithin(target, start, end = undefined) {
		const object = toObject(this, "copyWithin");
		const length = runtime.lengthOfObject(object);
		let to = toIndex(target, length, 0);
		let from = toIndex(start, length, 0);
		const last = toIndex(end, length, length);
		let count = last - from < length - to ? last - from : length - to;
		let step = 1;
		if (from < to && to < from + count) {
			step = -1;
			from += count - 1;
			to += count - 1;
		}
		for (; count > 0; count--) {
			moveElement(object, from, to);
			from += step;
			to += step;
		}
		return object;
	},
	entries() {
		return newArrayIterator(toObject(this, "entries"), 2);
	},
	every(callback, receiver = undefined) {
		const object = toObject(this, "every");
		const length = runtime.lengthOfObject(object);
		checkCallable(callback);
		for (let i = 0; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (runtime.isHole(item)) continue;
			if (!runtime.call(callback, receiver, item, i, object)) return false;
		}
		return true;
	},
	fill(value, start = undefined, end = undefined) {
		const object = toObject(this, "fill");
		const length = runtime.lengthOfObject(object);
		const from = toIndex(start, length, 0);
		const to = toIndex(end, length, length);
		for (let i = from; i < to; i++) object[i] = value;
		return object;
	},
	filter(callback, receiver = undefined) {
		const object = toObject(this, "filter");
		const length = runtime.lengthOfObject(object);
		checkCallable(callback);
		const target = newSpecies(object, 0);
		let count = 0;
		for (let i = 0; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (runtime.isHole(item)) continue;
			if (runtime.call(callback, receiver, item, i, object)) {
				runtime.defineElement(target, count++, item);
			}
		}
		return target;
	},
	find(callback, receiver = undefined) {
		return findWith(toObject(this, "find"), callback, receiver, 0, 1, false);
	},
	findIndex(callback, receiver = undefined) {
		return findWith(
			toObject(this, "findIndex"),
			callback,
			receiver,
			0,
			1,
			true
		);
	},
	findLast(callback, receiver = undefined) {
		return findWith(
			toObject(this, "findLast"),
			callback,
			receiver,
			-1,
			-1,
			false
		);
	},
	findLastIndex(callback, receiver = undefined) {
		return findWith(
			toObject(this, "findLastIndex"),
			callback,
			receiver,
			-1,
			-1,
			true
		);
	},
	flat(depth = undefined) {
		const object = toObject(this, "flat");
		const length = runtime.lengthOfObject(object);
		const levels = depth === undefined ? 1 : runtime.toInteger(depth);
		const target = newSpecies(object, 0);
		flatten(target, object, length, 0, levels);
		return target;
	},
	flatMap(callback, receiver = undefined) {
		const object = toObject(this, "flatMap");
		const length = runtime.lengthOfObject(object);
		checkCallable(callback);
		const target = newSpecies(object, 0);
		let at = 0;
		for (let i = 0; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (runtime.isHole(item)) continue;
			const mapped = runtime.call(callback, receiver, item, i, object);
			if (runtime.isArray(mapped)) {
				at = flatten(target, mapped, runtime.lengthOfObject(mapped), at, 0);
			} else {
				checkSafe(at + 1);
				runtime.defineElement(target, at++, mapped);
			}
		}
		return target;
	},
	forEach(callback, receiver = undefined) {
		const object = toObject(this, "forEach");
		const length = runtime.lengthOfObject(object);
		checkCallable(callback);
		for (let i = 0; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (runtime.isHole(item)) continue;
			runtime.call(callback, receiver, item, i, object);
		}
	},
	includes(target, start = undefined) {
		const object = toObject(this, "includes");
		const length = runtime.lengthOfObject(object);
		if (length === 0) return false;
		const from = toIndex(start, length, 0);
		// An `undefined` may be a hole, and a NaN is equal to nothing.
		if (target !== undefined && target === target && runtime.isFast(object)) {
			const at = runtime.findForward(object, target, from);
			// Converting the start may have made it longer.
			return at !== -1 && at < length;
		}
		for (let i = from; i < length; i++) {
			if (runtime.sameValueZero(object[i], target)) return true;
		}
		return false;
	},
	indexOf(target, start = undefined) {
		const object = toObject(this, "indexOf");
		const length = runtime.lengthOfObject(object);
		if (length === 0) return -1;
		const from = toIndex(start, length, 0);
		if (runtime.isFast(object)) {
			const at = runtime.findForward(object, target, from);
			return at < length ? at : -1;
		}
		for (let i = from; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (!runtime.isHole(item) && item === target) return i;
		}
		return -1;
	},
	join(separator) {
		if (
			runtime.isFast(this) &&
			(separator === undefined || typeof separator === "string")
		) {
			const text = runtime.joinElements(
				this,
				separator === undefined ? "," : separator
			);
			if (!runtime.isHole(text)) return text;
		}
		return joinSlowly(toObject(this, "join"), separator);
	},
	keys() {
		return newArrayIterator(toObject(this, "keys"), 0);
	},
	lastIndexOf(target, start = undefined) {
		const object = toObject(this, "lastIndexOf");
		const length = runtime.lengthOfObject(object);
		if (length === 0) return -1;
		let from = length - 1;
		if (runtime.argumentCount() > 1) {
			const relative = runtime.toInteger(start);
			if (relative < 0) from = length + relative;
			else if (relative < from) from = relative;
		}
		for (let i = from; i >= 0; i--) {
			const item = runtime.elementAt(object, i);
			if (!runtime.isHole(item) && item === target) return i;
		}
		return -1;
	},
	map(callback, receiver = undefined) {
		const object = toObject(this, "map");
		const length = runtime.lengthOfObject(object);
		checkCallable(callback);
		const target = newSpecies(object, length);
		for (let i = 0; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (runtime.isHole(item)) continue;
			runtime.defineElement(
				target,
				i,
				runtime.call(callback, receiver, item, i, object)
			);
		}
		return target;
	},
	pop() {
		if (runtime.isFast(this)) return runtime.popElement(this);
		const object = toObject(this, "pop");
		const length = runtime.lengthOfObject(object);
		if (length === 0) {
			object.length = 0;
			return undefined;
		}
		const item = object[length - 1];
		delete object[length - 1];
		object.length = length - 1;
		return item;
	},
	push(_item) {
		const count = runtime.argumentCount();
		if (runtime.isFast(this)) {
			return runtime.pushAll(this, count, runtime.argumentsFrom(0));
		}
		const object = toObject(this, "push");
		const length = runtime.lengthOfObject(object);
		const items = runtime.argumentList(0);
		if (length + count > MAXIMUM_INTEGER) {
			throw new TypeError(
				`Pushing ${count} elements on an array-like of length ${length} is disallowed by ECMA-262`
			);
		}
		for (let i = 0; i < count; i++) object[length + i] = items[i];
		object.length = length + count;
		return length + count;
	},
	reduce(callback, initial = undefined) {
		const object = toObject(this, "reduce");
		const length = runtime.lengthOfObject(object);
		checkCallable(callback);
		let i = 0;
		let result = initial;
		if (runtime.argumentCount() < 2) {
			let isFound = false;
			for (; i < length && !isFound; i++) {
				const item = runtime.elementAt(object, i);
				if (runtime.isHole(item)) continue;
				result = item;
				isFound = true;
			}
			if (!isFound) {
				throw new TypeError("Reduce of empty array with no initial value");
			}
		}
		for (; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (runtime.isHole(item)) continue;
			result = runtime.call(callback, undefined, result, item, i, object);
		}
		return result;
	},
	reduceRight(callback, initial = undefined) {
		const object = toObject(this, "reduceRight");
		const length = runtime.lengthOfObject(object);
		checkCallable(callback);
		let i = length - 1;
		let result = initial;
		if (runtime.argumentCount() < 2) {
			let isFound = false;
			for (; i >= 0 && !isFound; i--) {
				const item = runtime.elementAt(object, i);
				if (runtime.isHole(item)) continue;
				result = item;
				isFound = true;
			}
			if (!isFound) {
				throw new TypeError("Reduce of empty array with no initial value");
			}
		}
		for (; i >= 0; i--) {
			const item = runtime.elementAt(object, i);
			if (runtime.isHole(item)) continue;
			result = runtime.call(callback, undefined, result, item, i, object);
		}
		return result;
	},
	reverse() {
		if (runtime.isFast(this)) {
			runtime.reverseElements(this);
			return this;
		}
		const object = toObject(this, "reverse");
		const length = runtime.lengthOfObject(object);
		const middle = (length - (length % 2)) / 2;
		for (let lower = 0; lower < middle; lower++) {
			const upper = length - lower - 1;
			const first = runtime.elementAt(object, lower);
			const last = runtime.elementAt(object, upper);
			if (runtime.isHole(last)) {
				if (runtime.isHole(first)) continue;
				delete object[lower];
			} else {
				object[lower] = last;
			}
			if (runtime.isHole(first)) delete object[upper];
			else object[upper] = first;
		}
		return object;
	},
	shift() {
		if (runtime.isFast(this)) return runtime.shiftElement(this);
		const object = toObject(this, "shift");
		const length = runtime.lengthOfObject(object);
		if (length === 0) {
			object.length = 0;
			return undefined;
		}
		const first = object[0];
		for (let i = 1; i < length; i++) moveElement(object, i, i - 1);
		delete object[length - 1];
		object.length = length - 1;
		return first;
	},
	slice(start, end) {
		const object = toObject(this, "slice");
		const length = runtime.lengthOfObject(object);
		const from = toIndex(start, length, 0);
		const to = toIndex(end, length, length);
		if (
			runtime.isFast(object) &&
			object.length === length &&
			runtime.hasPlainSpecies(object)
		) {
			return runtime.sliceElements(object, from, to);
		}
		const target = newSpecies(object, to > from ? to - from : 0);
		let count = 0;
		for (let i = from; i < to; i++) {
			const item = runtime.elementAt(object, i);
			if (!runtime.isHole(item)) runtime.defineElement(target, count, item);
			count++;
		}
		target.length = count;
		return target;
	},
	some(callback, receiver = undefined) {
		const object = toObject(this, "some");
		const length = runtime.lengthOfObject(object);
		checkCallable(callback);
		for (let i = 0; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (runtime.isHole(item)) continue;
			if (runtime.call(callback, receiver, item, i, object)) return true;
		}
		return false;
	},
	sort(comparator) {
		checkComparator(comparator);
		const object = toObject(this, "sort");
		const length = runtime.lengthOfObject(object);
		if (length < 2) return object;
		const list = [];
		for (let i = 0; i < length; i++) {
			const item = runtime.elementAt(object, i);
			if (!runtime.isHole(item)) runtime.push(list, item);
		}
		sortList(list, comparator);
		for (let i = 0; i < list.length; i++) object[i] = list[i];
		for (let i = list.length; i < length; i++) {
			if (i in object) delete object[i];
		}
		return object;
	},
	splice(start, count) {
		const object = toObject(this, "splice");
		const length = runtime.lengthOfObject(object);
		const from = toIndex(start, length, 0);
		const given = runtime.argumentCount();
		const added = given > 2 ? given - 2 : 0;
		let removed = 0;
		if (given === 1) {
			removed = length - from;
		} else if (given > 1) {
			removed = runtime.toInteger(count);
			if (removed < 0) removed = 0;
			if (removed > length - from) removed = length - from;
		}
		// In this order: the sum first would be past what a number holds exactly.
		checkSafe(length - removed + added);
		if (
			runtime.isFast(object) &&
			object.length === length &&
			runtime.hasPlainSpecies(object)
		) {
			const target = runtime.sliceElements(object, from, from + removed);
			runtime.replaceElements(
				object,
				from,
				removed,
				added,
				runtime.argumentsFrom(2)
			);
			return target;
		}
		const items = runtime.argumentList(2);
		const target = newSpecies(object, removed);
		for (let i = 0; i < removed; i++) {
			const item = runtime.elementAt(object, from + i);
			if (!runtime.isHole(item)) runtime.defineElement(target, i, item);
		}
		target.length = removed;
		if (added < removed) {
			for (let i = from; i < length - removed; i++) {
				moveElement(object, i + removed, i + added);
			}
			for (let i = length; i > length - removed + added; i--) {
				delete object[i - 1];
			}
		} else if (added > removed) {
			for (let i = length - removed; i > from; i--) {
				moveElement(object, i + removed - 1, i + added - 1);
			}
		}
		for (let i = 0; i < added; i++) object[from + i] = items[i];
		object.length = length - removed + added;
		return target;
	},
	toLocaleString() {
		return joinSlowly(toObject(this, "toLocaleString"), ",", (item) =>
			item.toLocaleString()
		);
	},
	toReversed() {
		const object = toObject(this, "toReversed");
		const length = runtime.lengthOfObject(object);
		const target = newArray(length);
		for (let i = 0; i < length; i++) {
			runtime.defineElement(target, i, object[length - i - 1]);
		}
		return target;
	},
	toSorted(comparator) {
		checkComparator(comparator);
		const object = toObject(this, "toSorted");
		const list = copyOf(object, runtime.lengthOfObject(object));
		sortList(list, comparator);
		return list;
	},
	toSpliced(start, count) {
		const object = toObject(this, "toSpliced");
		const length = runtime.lengthOfObject(object);
		const from = toIndex(start, length, 0);
		const given = runtime.argumentCount();
		const items = runtime.argumentList(2);
		let removed = 0;
		if (given === 1) {
			removed = length - from;
		} else if (given > 1) {
			removed = runtime.toInteger(count);
			if (removed < 0) removed = 0;
			if (removed > length - from) removed = length - from;
		}
		const total = length - removed + items.length;
		checkSafe(total);
		const target = newArray(total);
		let at = 0;
		for (let i = 0; i < from; i++) {
			runtime.defineElement(target, at++, object[i]);
		}
		for (let i = 0; i < items.length; i++) {
			runtime.defineElement(target, at++, items[i]);
		}
		for (let i = from + removed; i < length; i++) {
			runtime.defineElement(target, at++, object[i]);
		}
		return target;
	},
	toString() {
		const object = toObject(this, "toString");
		const { join } = object;
		return runtime.call(
			runtime.isCallable(join) ? join : objectToString,
			object
		);
	},
	unshift(_item) {
		const count = runtime.argumentCount();
		if (runtime.isFast(this)) {
			runtime.replaceElements(this, 0, 0, count, runtime.argumentsFrom(0));
			return this.length;
		}
		const object = toObject(this, "unshift");
		const length = runtime.lengthOfObject(object);
		const items = runtime.argumentList(0);
		if (count > 0) {
			checkSafe(length + count);
			for (let i = length - 1; i >= 0; i--) {
				moveElement(object, i, i + count);
			}
			for (let i = 0; i < count; i++) object[i] = items[i];
		}
		object.length = length + count;
		return length + count;
	},
	values() {
		return newArrayIterator(toObject(this, "values"), 1);
	},
	with(index, value) {
		const object = toObject(this, "with");
		const length = runtime.lengthOfObject(object);
		const relative = runtime.toInteger(index);
		const at = relative < 0 ? length + relative : relative;
		if (at < 0 || at >= length) {
			throw new RangeError(`Invalid index : ${index}`);
		}
		const target = newArray(length);
		for (let i = 0; i < length; i++) {
			runtime.defineElement(target, i, i === at ? value : object[i]);
		}
		return target;
	}
});

const objectToString = runtime.OBJECT_PROTOTYPE().toString;
runtime.ARRAY_VALUES(prototype.values);
runtime.ARRAY_PUSH(prototype.push);
runtime.ARRAY_POP(prototype.pop);
defineValue(
	prototype,
	runtime.SYMBOL_ITERATOR(),
	runtime.ARRAY_VALUES(),
	HIDDEN
);

const unscopables = runtime.newObject(null, 0);
const hidden = [
	"at",
	"copyWithin",
	"entries",
	"fill",
	"find",
	"findIndex",
	"findLast",
	"findLastIndex",
	"flat",
	"flatMap",
	"includes",
	"keys",
	"toReversed",
	"toSorted",
	"toSpliced",
	"values"
];
for (let i = 0; i < hidden.length; i++) unscopables[hidden[i]] = true;
defineValue(prototype, runtime.SYMBOL_UNSCOPABLES(), unscopables, CONFIGURABLE);

module.exports = { ArrayClass, joinSlowly, prototype };
