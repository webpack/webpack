/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `%TypedArray%` and the twelve classes that extend it. Their elements are the
 * runtime's own properties (`buffers.js`), read and written by index.
 */

const {
	isBuffer,
	newBuffer,
	speciesOf,
	toIndex,
	toRelative
} = require("./buffers");
const {
	HIDDEN,
	defineConstructor,
	defineMethods,
	defineValue,
	makeConstructor
} = require("./define");
const { RangeError, TypeError, showPlain } = require("./errors");
const { checkCallable, newArrayIterator } = require("./iterators");

/** @typedef {Uint8Array | BigInt64Array} TypedArray */

// The class of an `Int8Array`, which the others follow, and its prototype's
// place among the intrinsics.
const FIRST_CLASS = 93;
const FIRST_PROTOTYPE = 252;
const FIRST_BIG = 103;
const NAMES = [
	"Int8Array",
	"Uint8Array",
	"Uint8ClampedArray",
	"Int16Array",
	"Uint16Array",
	"Float16Array",
	"Int32Array",
	"Uint32Array",
	"Float32Array",
	"Float64Array",
	"BigInt64Array",
	"BigUint64Array"
];
const SIZES = [1, 1, 1, 2, 2, 2, 4, 4, 4, 8, 8, 8];

/** @type {Function[]} */
const classes = [];

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);

/**
 * @returns {never} it throws
 */
const refuse = function () {
	throw new TypeError("Abstract class TypedArray not directly constructable");
};
const TypedArrayClass = makeConstructor("TypedArray", 0, refuse, prototype);

/**
 * @param {unknown} view any value
 * @param {string} name what is to be done with it, for the message
 * @returns {number} how many elements it has, once it is known to be a typed array that has them
 */
const lengthOf = (view, name) => {
	if (!runtime.isView(view)) throw new TypeError("this is not a typed array.");
	const length = runtime.viewLength(view);
	if (length === -1) {
		throw new TypeError(`Cannot perform ${name} on a detached ArrayBuffer`);
	}
	return length;
};

/**
 * @param {unknown} value `this` of a getter or a method
 * @param {string} name its name, for the message
 * @returns {TypedArray} it, a typed array that may have lost its elements
 */
const checkView = (value, name) => {
	if (!runtime.isView(value)) {
		throw new TypeError(
			`Method ${name} called on incompatible receiver ${showPlain(value)}`
		);
	}
	return value;
};

/**
 * @param {unknown} callback what a method is given to call
 * @returns {void}
 */
const checkCallback = (callback) => {
	if (!runtime.isCallable(callback)) {
		throw new TypeError(`${showPlain(callback)} is not a function`);
	}
};

/**
 * @param {unknown} view any value
 * @param {string} name what is to be done with it, for the message
 * @returns {number} how many elements it has, once it is known to be a typed array that may be written
 */
const lengthToWrite = (view, name) => {
	const length = lengthOf(view, name);
	if (runtime.isImmutable(runtime.dataOf(view))) {
		throw new TypeError(`Cannot perform ${name} on an immutable ArrayBuffer`);
	}
	return length;
};

/**
 * @param {string} name a method of `%TypedArray%.prototype`
 * @returns {string} it as a message names it
 */
const titleOf = (name) => `%TypedArray%.prototype.${name}`;

/**
 * @param {TypedArray} view a typed array
 * @returns {boolean} whether its elements are big integers
 */
const isBig = (view) => runtime.classOf(view) >= FIRST_BIG;

/**
 * Gives a new typed array a buffer of its own.
 * @param {TypedArray} view the array
 * @param {number} length how many elements it has
 * @returns {TypedArray} it
 */
const allocate = (view, length) => {
	const size = SIZES[runtime.classOf(view) - FIRST_CLASS];
	runtime.setView(view, newBuffer(length * size), 0, length);
	return view;
};

/**
 * @param {number} kind a typed array's class
 * @param {number} length how many elements
 * @returns {TypedArray} a new one of zeros
 */
const newTyped = (kind, length) =>
	allocate(
		runtime.newObject(
			runtime.intrinsic(kind - FIRST_CLASS + FIRST_PROTOTYPE),
			kind
		),
		length
	);

/**
 * @param {unknown} made what a constructor made to be written
 * @param {number} length how many elements it must have, at least
 * @returns {TypedArray} it
 */
const checkMade = (made, length) => {
	if (lengthToWrite(made, "%TypedArray%.create") < length) {
		throw new TypeError(
			"Derived TypedArray constructor created an array which was too small"
		);
	}
	return made;
};

/**
 * `TypedArrayCreateFromConstructor` with a length.
 * @param {Function} constructor a constructor
 * @param {number} length how many elements
 * @returns {TypedArray} what it makes
 */
const createWith = (constructor, length) => {
	for (let i = 0; i < classes.length; i++) {
		if (classes[i] === constructor) return newTyped(FIRST_CLASS + i, length);
	}
	return checkMade(runtime.construct(constructor, constructor, length), length);
};

/**
 * @param {TypedArray} view a typed array
 * @param {TypedArray} made one its species made
 * @returns {TypedArray} that, when both hold the same kind of numbers
 */
const checkContent = (view, made) => {
	if (isBig(view) !== isBig(made)) {
		throw new TypeError(
			"Content type of the derived TypedArray constructor does not match"
		);
	}
	return made;
};

/**
 * `TypedArraySpeciesCreate` with a length.
 * @param {TypedArray} view a typed array
 * @param {number} length how many elements the new one has
 * @returns {TypedArray} the new one
 */
const createLike = (view, length) =>
	checkContent(
		view,
		createWith(
			speciesOf(view, classes[runtime.classOf(view) - FIRST_CLASS]),
			length
		)
	);

/**
 * `InitializeTypedArrayFromArrayBuffer`.
 * @param {TypedArray} view a new typed array
 * @param {object} buffer the buffer it shows
 * @param {unknown} byteOffset its first byte there
 * @param {unknown} length how many elements it has
 * @returns {void}
 */
const showBuffer = (view, buffer, byteOffset, length) => {
	const place = runtime.classOf(view) - FIRST_CLASS;
	const size = SIZES[place];
	const offset = toIndex(
		byteOffset,
		`Start offset ${showPlain(byteOffset)} is outside the bounds of the buffer`
	);
	if (offset % size !== 0) {
		throw new RangeError(
			`start offset of ${NAMES[place]} should be a multiple of ${size}`
		);
	}
	const count =
		length === undefined
			? -1
			: toIndex(length, `Invalid typed array length: ${showPlain(length)}`);
	const bytes = runtime.bufferLength(buffer);
	if (bytes === -1) {
		throw new TypeError("Cannot perform Construct on a detached ArrayBuffer");
	}
	if (count !== -1) {
		if (offset + count * size > bytes) {
			throw new RangeError(`Invalid typed array length: ${count}`);
		}
		runtime.setView(view, buffer, offset, count);
		return;
	}
	const isFixed = runtime.bufferMaximum(buffer) === -1;
	if (isFixed && bytes % size !== 0) {
		throw new RangeError(
			`byte length of ${NAMES[place]} should be a multiple of ${size}`
		);
	}
	if (offset > bytes) {
		throw new RangeError(
			`Start offset ${offset} is outside the bounds of the buffer`
		);
	}
	runtime.setView(view, buffer, offset, isFixed ? (bytes - offset) / size : -1);
};

/**
 * @param {unknown} source what a typed array is made from
 * @param {unknown} method its `@@iterator`, `undefined` for none
 * @returns {unknown[]} a new array of its values, one the program cannot reach
 */
const valuesOf = (source, method) => {
	const values = [];
	const iterator = runtime.isPlainlyIterable(source)
		? runtime.startIterator(source)
		: runtime.iteratorOf(runtime.call(method, source));
	for (;;) {
		const item = runtime.stepIterator(iterator);
		if (runtime.isHole(item)) return values;
		runtime.push(values, item);
	}
};

/**
 * @param {object} source an object
 * @returns {Function | undefined} its `@@iterator`
 */
const iteratorOf = (source) => {
	const method = source[runtime.SYMBOL_ITERATOR()];
	if (method === undefined || method === null) return undefined;
	checkCallable(method);
	return method;
};

/**
 * @param {number} kind a class of typed arrays
 * @returns {Function} its constructor's code
 */
const makeClass = (kind) => {
	const name = NAMES[kind - FIRST_CLASS];
	const place = kind - FIRST_CLASS + FIRST_PROTOTYPE;
	return function (source, byteOffset, length) {
		if (new.target === undefined) {
			throw new TypeError(`Constructor ${name} requires 'new'`);
		}
		if (!runtime.isObject(source)) {
			const count = toIndex(
				source,
				`Invalid typed array length: ${showPlain(source)}`
			);
			return allocate(runtime.createFrom(new.target, place, kind), count);
		}
		const view = runtime.createFrom(new.target, place, kind);
		if (runtime.isView(source)) {
			const count = lengthOf(source, "Construct");
			allocate(view, count);
			if (isBig(source) !== isBig(view)) {
				throw new TypeError(
					"Cannot mix BigInt and other types, use explicit conversions"
				);
			}
			runtime.copyView(view, 0, source, 0, count);
			return view;
		}
		if (isBuffer(source)) {
			showBuffer(view, source, byteOffset, length);
			return view;
		}
		const method = iteratorOf(source);
		const isIterable = method !== undefined;
		const values = isIterable ? valuesOf(source, method) : source;
		const count = isIterable ? values.length : runtime.lengthOfObject(values);
		allocate(view, count);
		for (let i = 0; i < count; i++) runtime.setViewAt(view, i, values[i]);
		return view;
	};
};

for (let i = 0; i < NAMES.length; i++) {
	const own = runtime.newObject(prototype, 0);
	runtime.setIntrinsic(FIRST_PROTOTYPE + i, own);
	const constructor = defineConstructor(
		NAMES[i],
		3,
		makeClass(FIRST_CLASS + i),
		own
	);
	runtime.setPrototype(constructor, TypedArrayClass);
	defineValue(constructor, "BYTES_PER_ELEMENT", SIZES[i], 0);
	defineValue(own, "BYTES_PER_ELEMENT", SIZES[i], 0);
	runtime.push(classes, constructor);
}

/**
 * @param {unknown} constructor `this` of `from` or `of`
 * @returns {void}
 */
const checkConstructor = (constructor) => {
	if (!runtime.isConstructor(constructor)) {
		throw new TypeError(`${showPlain(constructor)} is not a constructor`);
	}
};

defineMethods(TypedArrayClass, {
	from(source, mapper = undefined, receiver = undefined) {
		checkConstructor(this);
		if (mapper !== undefined) checkCallable(mapper);
		if (source === undefined || source === null) {
			throw new TypeError(
				`${source === null ? "object null" : "undefined"} is not iterable (cannot read property Symbol(Symbol.iterator))`
			);
		}
		const method = iteratorOf(source);
		const values =
			method === undefined
				? runtime.toObject(source)
				: valuesOf(source, method);
		const length =
			method === undefined ? runtime.lengthOfObject(values) : values.length;
		const view = createWith(this, length);
		for (let i = 0; i < length; i++) {
			const item = values[i];
			view[i] =
				mapper === undefined ? item : runtime.call(mapper, receiver, item, i);
		}
		return view;
	},
	of() {
		const items = runtime.argumentList(0);
		checkConstructor(this);
		const view = createWith(this, items.length);
		for (let i = 0; i < items.length; i++) view[i] = items[i];
		return view;
	},
	get [runtime.SYMBOL_SPECIES()]() {
		return this;
	}
});

/**
 * @param {unknown} view `this` of a method
 * @param {string} name the method's name
 * @param {unknown} callback what it is given
 * @param {unknown} receiver the callback's `this`
 * @param {boolean} isBackward whether the last element comes first
 * @param {boolean} isIndex whether the index is wanted, not the element
 * @returns {unknown} the first element the callback says yes to, or its index
 */
const findWith = (view, name, callback, receiver, isBackward, isIndex) => {
	const length = lengthOf(view, titleOf(name));
	checkCallback(callback);
	for (let i = 0; i < length; i++) {
		const at = isBackward ? length - 1 - i : i;
		const item = runtime.viewAt(view, at);
		if (runtime.call(callback, receiver, item, at, view)) {
			return isIndex ? at : item;
		}
	}
	return isIndex ? -1 : undefined;
};

/**
 * @param {unknown} view `this` of a method
 * @param {string} name the method's name
 * @param {unknown} callback what it is given
 * @param {unknown} receiver the callback's `this`
 * @param {boolean} wanted what ends the search
 * @returns {boolean} whether the callback said so of an element
 */
const isAny = (view, name, callback, receiver, wanted) => {
	const length = lengthOf(view, titleOf(name));
	checkCallback(callback);
	for (let i = 0; i < length; i++) {
		const item = runtime.viewAt(view, i);
		const answer = runtime.call(callback, receiver, item, i, view);
		if (runtime.toBoolean(answer) === wanted) return true;
	}
	return false;
};

/**
 * @param {unknown} view `this` of a method
 * @param {string} name the method's name
 * @param {unknown} callback what it is given
 * @param {boolean} hasInitial whether it is given a first result
 * @param {unknown} initial that one
 * @param {boolean} isBackward whether the last element comes first
 * @returns {unknown} the last result
 */
const reduce = (view, name, callback, hasInitial, initial, isBackward) => {
	const length = lengthOf(view, titleOf(name));
	checkCallback(callback);
	let i = 0;
	let result = initial;
	if (!hasInitial) {
		if (length === 0) {
			throw new TypeError("Reduce of empty array with no initial value");
		}
		result = runtime.viewAt(view, isBackward ? length - 1 : 0);
		i = 1;
	}
	for (; i < length; i++) {
		const at = isBackward ? length - 1 - i : i;
		const item = runtime.viewAt(view, at);
		result = runtime.call(callback, undefined, result, item, at, view);
	}
	return result;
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
 * @param {TypedArray} view what is sorted
 * @param {TypedArray} target where the sorted elements go, the same or a new one
 * @param {number} length how many there are
 * @param {Function | undefined} comparator what orders them
 * @returns {TypedArray} the target
 */
const sort = (view, target, length, comparator) => {
	if (comparator === undefined) {
		if (target !== view) runtime.copyView(target, 0, view, 0, length);
		runtime.sortView(target);
		return target;
	}
	const values = [];
	for (let i = 0; i < length; i++) {
		runtime.push(values, runtime.viewAt(view, i));
	}
	runtime.sortValues(values, undefined, comparator);
	for (let i = 0; i < length; i++) runtime.setViewAt(target, i, values[i]);
	return target;
};

defineMethods(prototype, {
	at(index) {
		const length = lengthOf(this, titleOf("at"));
		const relative = runtime.toInteger(index);
		const at = relative < 0 ? length + relative : relative;
		// Converting the index may have made it longer.
		return at < length ? runtime.viewAt(this, at) : undefined;
	},
	get buffer() {
		checkView(this, "get %TypedArray%.prototype.buffer");
		return runtime.dataOf(this);
	},
	get byteLength() {
		checkView(this, "get TypedArray.prototype.byteLength");
		const length = runtime.viewLength(this);
		return length === -1
			? 0
			: length * SIZES[runtime.classOf(this) - FIRST_CLASS];
	},
	get byteOffset() {
		checkView(this, "get TypedArray.prototype.byteOffset");
		return runtime.viewLength(this) === -1 ? 0 : runtime.viewOffset(this);
	},
	copyWithin(target, start, end = undefined) {
		const name = titleOf("copyWithin");
		const length = lengthToWrite(this, name);
		const to = toRelative(target, length, 0);
		const from = toRelative(start, length, 0);
		const last = toRelative(end, length, length);
		let count = last - from < length - to ? last - from : length - to;
		if (count <= 0) return this;
		// What the arguments ran may have made the buffer shorter.
		const left = lengthOf(this, name);
		if (count > left - from) count = left - from;
		if (count > left - to) count = left - to;
		runtime.copyView(this, to, this, from, count);
		return this;
	},
	entries() {
		lengthOf(this, titleOf("entries"));
		return newArrayIterator(this, 2);
	},
	every(callback, receiver = undefined) {
		return !isAny(this, "every", callback, receiver, false);
	},
	fill(value, start = undefined, end = undefined) {
		const name = titleOf("fill");
		const length = lengthToWrite(this, name);
		const element = runtime.toElement(runtime.classOf(this), value);
		const from = toRelative(start, length, 0);
		const to = toRelative(end, length, length);
		const left = lengthOf(this, name);
		runtime.fillView(this, element, from, to > left ? left : to);
		return this;
	},
	filter(callback, receiver = undefined) {
		const length = lengthOf(this, titleOf("filter"));
		checkCallback(callback);
		const kept = [];
		for (let i = 0; i < length; i++) {
			const item = runtime.viewAt(this, i);
			if (runtime.call(callback, receiver, item, i, this)) {
				runtime.push(kept, item);
			}
		}
		const made = createLike(this, kept.length);
		for (let i = 0; i < kept.length; i++) made[i] = kept[i];
		return made;
	},
	find(callback, receiver = undefined) {
		return findWith(this, "find", callback, receiver, false, false);
	},
	findIndex(callback, receiver = undefined) {
		return findWith(this, "findIndex", callback, receiver, false, true);
	},
	findLast(callback, receiver = undefined) {
		return findWith(this, "findLast", callback, receiver, true, false);
	},
	findLastIndex(callback, receiver = undefined) {
		return findWith(this, "findLastIndex", callback, receiver, true, true);
	},
	forEach(callback, receiver = undefined) {
		const length = lengthOf(this, titleOf("forEach"));
		checkCallback(callback);
		for (let i = 0; i < length; i++) {
			runtime.call(callback, receiver, runtime.viewAt(this, i), i, this);
		}
	},
	includes(target, start = undefined) {
		const length = lengthOf(this, titleOf("includes"));
		if (length === 0) return false;
		const from = toRelative(start, length, 0);
		if (target === undefined) {
			// Only what the buffer lost since is `undefined`.
			return from < length && runtime.viewLength(this) < length;
		}
		return runtime.findInView(this, target, from, length, true) !== -1;
	},
	indexOf(target, start = undefined) {
		const length = lengthOf(this, titleOf("indexOf"));
		if (length === 0) return -1;
		const from = toRelative(start, length, 0);
		return runtime.findInView(this, target, from, length, false);
	},
	join(separator) {
		const length = lengthOf(this, titleOf("join"));
		const between = separator === undefined ? "," : `${separator}`;
		const items = [];
		for (let i = 0; i < length; i++) {
			runtime.push(items, runtime.viewAt(this, i));
		}
		return runtime.joinElements(items, between);
	},
	keys() {
		lengthOf(this, titleOf("keys"));
		return newArrayIterator(this, 0);
	},
	lastIndexOf(target, start = undefined) {
		const length = lengthOf(this, titleOf("lastIndexOf"));
		if (length === 0) return -1;
		let from = length - 1;
		if (runtime.argumentCount() > 1) {
			const relative = runtime.toInteger(start);
			if (relative < 0) from = length + relative;
			else if (relative < from) from = relative;
		}
		for (let i = from; i >= 0; i--) {
			const item = runtime.viewAt(this, i);
			if (item !== undefined && item === target) return i;
		}
		return -1;
	},
	get length() {
		checkView(this, "get TypedArray.prototype.length");
		const length = runtime.viewLength(this);
		return length === -1 ? 0 : length;
	},
	map(callback, receiver = undefined) {
		const length = lengthOf(this, titleOf("map"));
		checkCallback(callback);
		const own = classes[runtime.classOf(this) - FIRST_CLASS];
		const constructor = speciesOf(this, own);
		const made = checkContent(this, createWith(constructor, length));
		// The callback may detach only one the program has seen, which V8 refuses.
		const isSeen = constructor !== own;
		for (let i = 0; i < length; i++) {
			const value = runtime.call(
				callback,
				receiver,
				runtime.viewAt(this, i),
				i,
				this
			);
			if (isSeen && runtime.bufferLength(runtime.dataOf(made)) === -1) {
				lengthOf(made, titleOf("map"));
			}
			made[i] = value;
		}
		return made;
	},
	reduce(callback, initial = undefined) {
		const hasInitial = runtime.argumentCount() > 1;
		return reduce(this, "reduce", callback, hasInitial, initial, false);
	},
	reduceRight(callback, initial = undefined) {
		const hasInitial = runtime.argumentCount() > 1;
		return reduce(this, "reduceRight", callback, hasInitial, initial, true);
	},
	reverse() {
		const length = lengthToWrite(this, titleOf("reverse"));
		for (let i = 0; i < length - 1 - i; i++) {
			const first = runtime.viewAt(this, i);
			runtime.setViewAt(this, i, runtime.viewAt(this, length - 1 - i));
			runtime.setViewAt(this, length - 1 - i, first);
		}
		return this;
	},
	set(source, offset = undefined) {
		if (!runtime.isView(this)) {
			throw new TypeError("this is not a typed array.");
		}
		const name = titleOf("set");
		if (runtime.isImmutable(runtime.dataOf(this))) lengthToWrite(this, name);
		const at = runtime.toInteger(offset);
		if (at < 0) throw new RangeError("offset is out of bounds");
		const length = lengthOf(this, name);
		if (runtime.isView(source)) {
			const count = lengthOf(source, name);
			if (isBig(source) !== isBig(this)) {
				throw new TypeError(
					"Cannot mix BigInt and other types, use explicit conversions"
				);
			}
			if (at + count > length) throw new RangeError("offset is out of bounds");
			runtime.copyView(this, at, source, 0, count);
			return;
		}
		const list = runtime.toObject(source);
		const count = runtime.lengthOfObject(list);
		if (at + count > length) throw new RangeError("offset is out of bounds");
		for (let i = 0; i < count; i++) runtime.setViewAt(this, at + i, list[i]);
	},
	slice(start, end) {
		const name = titleOf("slice");
		const length = lengthOf(this, name);
		const from = toRelative(start, length, 0);
		const to = toRelative(end, length, length);
		const count = to > from ? to - from : 0;
		const made = createLike(this, count);
		if (count === 0) return made;
		// Making the slice may have made the buffer shorter.
		const left = lengthOf(this, name);
		const last = to < left ? to : left;
		if (
			runtime.classOf(made) === runtime.classOf(this) &&
			runtime.dataOf(made) !== runtime.dataOf(this)
		) {
			const room = runtime.viewLength(made);
			const kept = last - from < room ? last - from : room;
			runtime.copyView(made, 0, this, from, kept);
			return made;
		}
		for (let i = from; i < last; i++) made[i - from] = runtime.viewAt(this, i);
		return made;
	},
	some(callback, receiver = undefined) {
		return isAny(this, "some", callback, receiver, true);
	},
	sort(comparator) {
		checkComparator(comparator);
		const length = lengthToWrite(this, titleOf("sort"));
		return sort(this, this, length, comparator);
	},
	subarray(start, end) {
		checkView(this, titleOf("subarray"));
		const buffer = runtime.dataOf(this);
		const length =
			runtime.viewLength(this) === -1 ? 0 : runtime.viewLength(this);
		const place = runtime.classOf(this) - FIRST_CLASS;
		const from = toRelative(start, length, 0);
		const isOpen = end === undefined && runtime.isTracking(this);
		const to = isOpen ? length : toRelative(end, length, length);
		const offset = runtime.viewOffset(this) + from * SIZES[place];
		const constructor = speciesOf(this, classes[place]);
		const made = isOpen
			? runtime.construct(constructor, constructor, buffer, offset)
			: runtime.construct(
					constructor,
					constructor,
					buffer,
					offset,
					to > from ? to - from : 0
				);
		lengthOf(made, titleOf("subarray"));
		return checkContent(this, made);
	},
	toLocaleString() {
		const length = lengthOf(this, titleOf("toLocaleString"));
		let text = "";
		for (let i = 0; i < length; i++) {
			if (i > 0) text += ",";
			const item = runtime.viewAt(this, i);
			if (item !== undefined) text += `${item.toLocaleString()}`;
		}
		return text;
	},
	toReversed() {
		const length = lengthOf(this, titleOf("toReversed"));
		const made = newTyped(runtime.classOf(this), length);
		for (let i = 0; i < length; i++) {
			runtime.setViewAt(made, i, runtime.viewAt(this, length - 1 - i));
		}
		return made;
	},
	toSorted(comparator) {
		checkComparator(comparator);
		const length = lengthOf(this, titleOf("toSorted"));
		return sort(
			this,
			newTyped(runtime.classOf(this), length),
			length,
			comparator
		);
	},
	values() {
		lengthOf(this, titleOf("values"));
		return newArrayIterator(this, 1);
	},
	with(index, value) {
		const length = lengthOf(this, titleOf("with"));
		const relative = runtime.toInteger(index);
		const at = relative < 0 ? length + relative : relative;
		const element = runtime.toElement(runtime.classOf(this), value);
		if (at < 0 || at >= runtime.viewLength(this)) {
			throw new RangeError("Invalid typed array index");
		}
		const made = newTyped(runtime.classOf(this), length);
		const left = runtime.viewLength(this);
		runtime.copyView(made, 0, this, 0, left < length ? left : length);
		// Elements lost since are `undefined`, a NaN where there is one.
		for (let i = left; i < length; i++) runtime.setViewAt(made, i, undefined);
		runtime.setViewAt(made, at, element);
		return made;
	},
	get [runtime.SYMBOL_TO_STRING_TAG()]() {
		return runtime.isView(this)
			? NAMES[runtime.classOf(this) - FIRST_CLASS]
			: undefined;
	}
});
defineValue(prototype, "toString", runtime.ARRAY_PROTOTYPE().toString, HIDDEN);
defineValue(prototype, runtime.SYMBOL_ITERATOR(), prototype.values, HIDDEN);
runtime.VIEW_VALUES(prototype.values);
runtime.getOwn(prototype, runtime.toKey("length"));
runtime.VIEW_LENGTH_ACCESSOR(runtime.foundValue());

module.exports = { FIRST_CLASS, NAMES, SIZES, lengthOf, newTyped, prototype };
