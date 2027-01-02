/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `ArrayBuffer`, `SharedArrayBuffer` and `DataView`. The bytes and what reads
 * them are the runtime's (`buffers.js`); a program here has one thread, so a
 * shared buffer is one that cannot be detached.
 */

const { defineConstructor, defineMethods } = require("./define");
const { RangeError, TypeError, showPlain } = require("./errors");
const { defineTag } = require("./iterators");

// The largest one the runtime makes: see `buffers.js` there.
const MOST_BYTES = 1073741824;
const CLASS_ARRAY_BUFFER = 90;
const CLASS_SHARED_ARRAY_BUFFER = 91;
const CLASS_DATA_VIEW = 92;
const ARRAY_BUFFER_PROTOTYPE = 264;
const SHARED_ARRAY_BUFFER_PROTOTYPE = 265;
const DATA_VIEW_PROTOTYPE = 266;
const MAXIMUM_INTEGER = 9007199254740991;

const bufferPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
const sharedPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
const dataViewPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.ARRAY_BUFFER_PROTOTYPE(bufferPrototype);
runtime.SHARED_ARRAY_BUFFER_PROTOTYPE(sharedPrototype);
runtime.DATA_VIEW_PROTOTYPE(dataViewPrototype);

/**
 * `ToIndex`.
 * @param {unknown} value any value
 * @param {string} message what the error says when it is no index
 * @returns {number} it as an index
 */
const toIndex = (value, message) => {
	if (value === undefined) return 0;
	const index = runtime.toInteger(value);
	if (index < 0 || index > MAXIMUM_INTEGER) throw new RangeError(message);
	return index;
};

/**
 * @param {unknown} value an index a method is given, from the end when negative
 * @param {number} length how many there are
 * @param {number} missing what it is when `undefined`
 * @returns {number} the index it means, from `0` to the length
 */
const toRelative = (value, length, missing) => {
	if (value === undefined) return missing;
	const relative = runtime.toInteger(value);
	if (relative < 0) return relative + length < 0 ? 0 : relative + length;
	return relative > length ? length : relative;
};

/**
 * @param {unknown} value any value
 * @returns {boolean} whether it is a buffer, shared or not
 */
const isBuffer = (value) => {
	const kind = runtime.classOf(value);
	return kind === CLASS_ARRAY_BUFFER || kind === CLASS_SHARED_ARRAY_BUFFER;
};

/**
 * @param {unknown} buffer any value
 * @returns {boolean} whether it is a detached buffer
 */
const isDetached = (buffer) =>
	isBuffer(buffer) && runtime.bufferLength(buffer) === -1;

/**
 * @param {number} length how many bytes
 * @param {number} maximum how many they may grow to, `-1` for a fixed length
 * @returns {object} what a buffer holds
 */
const allocate = (length, maximum) => {
	let bytes = runtime.newBytes(length, maximum);
	if (bytes === undefined && length <= MOST_BYTES) {
		// Buffers nothing holds any more may have what it takes.
		runtime.collectAll();
		bytes = runtime.newBytes(length, maximum);
	}
	if (bytes === undefined) {
		throw new RangeError("Array buffer allocation failed");
	}
	return bytes;
};

/**
 * @param {number} length how many bytes
 * @returns {ArrayBuffer} a new buffer of zeros
 */
const newBuffer = (length) => {
	const bytes = allocate(length, -1);
	const buffer = runtime.newObject(bufferPrototype, CLASS_ARRAY_BUFFER);
	runtime.setData(buffer, bytes);
	return buffer;
};

/**
 * @param {unknown} value `this` of a method
 * @param {number} kind the class it must have
 * @param {string} name the method, for the message
 * @returns {object} it
 */
const checkBuffer = (value, kind, name) => {
	if (runtime.classOf(value) !== kind) {
		throw new TypeError(
			`Method ${name} called on incompatible receiver ${showPlain(value)}`
		);
	}
	return value;
};

/**
 * @param {object} buffer a buffer
 * @param {string} name what is to be done with it, for the message
 * @returns {void}
 */
const checkAttached = (buffer, name) => {
	if (runtime.bufferLength(buffer) === -1) {
		throw new TypeError(`Cannot perform ${name} on a detached ArrayBuffer`);
	}
};

/**
 * @param {object} buffer a buffer
 * @param {string} name what is to be done with it, for the message
 * @returns {void}
 */
const checkMutable = (buffer, name) => {
	if (runtime.isImmutable(buffer)) {
		throw new TypeError(`Cannot perform ${name} on an immutable ArrayBuffer`);
	}
};

/**
 * @param {string} name a constructor's name
 * @param {number} kind its objects' class
 * @param {number} place its prototype's place among the intrinsics
 * @returns {Function} the constructor's code
 */
const makeBufferClass = (name, kind, place) =>
	function (length, options = undefined) {
		if (new.target === undefined) {
			throw new TypeError(`Constructor ${name} requires 'new'`);
		}
		const count = toIndex(length, "Invalid array buffer length");
		let maximum = -1;
		if (runtime.isObject(options)) {
			const { maxByteLength } = options;
			if (maxByteLength !== undefined) {
				maximum = toIndex(maxByteLength, "Invalid array buffer max length");
				if (count > maximum) {
					throw new RangeError("Invalid array buffer max length");
				}
			}
		}
		const buffer = runtime.createFrom(new.target, place, kind);
		runtime.setData(buffer, allocate(count, maximum));
		return buffer;
	};

const ArrayBufferClass = defineConstructor(
	"ArrayBuffer",
	1,
	makeBufferClass("ArrayBuffer", CLASS_ARRAY_BUFFER, ARRAY_BUFFER_PROTOTYPE),
	bufferPrototype
);
const SharedArrayBufferClass = defineConstructor(
	"SharedArrayBuffer",
	1,
	makeBufferClass(
		"SharedArrayBuffer",
		CLASS_SHARED_ARRAY_BUFFER,
		SHARED_ARRAY_BUFFER_PROTOTYPE
	),
	sharedPrototype
);

defineMethods(ArrayBufferClass, {
	isView(value) {
		return runtime.isView(value) || runtime.classOf(value) === CLASS_DATA_VIEW;
	},
	get [runtime.SYMBOL_SPECIES()]() {
		return this;
	}
});
defineMethods(SharedArrayBufferClass, {
	get [runtime.SYMBOL_SPECIES()]() {
		return this;
	}
});

/**
 * `SpeciesConstructor`.
 * @param {object} object an object
 * @param {Function} fallback the constructor when it names none
 * @returns {Function} what makes another like it
 */
const speciesOf = (object, fallback) => {
	const { constructor } = object;
	if (constructor === undefined) return fallback;
	if (!runtime.isObject(constructor)) {
		throw new TypeError("The .constructor property is not an object");
	}
	const species = constructor[runtime.SYMBOL_SPECIES()];
	if (species === undefined || species === null) return fallback;
	if (!runtime.isConstructor(species)) {
		throw new TypeError(
			"object.constructor[Symbol.species] is not a constructor"
		);
	}
	return species;
};

/**
 * `ArrayBuffer.prototype.slice` and that of `SharedArrayBuffer`.
 * @param {object} buffer a buffer
 * @param {unknown} start where the slice starts
 * @param {unknown} end where it ends
 * @param {number} kind its class
 * @param {string} name the method, for the messages
 * @returns {object} the slice
 */
const slice = (buffer, start, end, kind, name) => {
	const length = runtime.bufferLength(buffer);
	const from = toRelative(start, length, 0);
	const to = toRelative(end, length, length);
	const count = to > from ? to - from : 0;
	const constructor = speciesOf(
		buffer,
		kind === CLASS_ARRAY_BUFFER ? ArrayBufferClass : SharedArrayBufferClass
	);
	const made = checkBuffer(
		runtime.construct(constructor, constructor, count),
		kind,
		name
	);
	checkAttached(made, name);
	checkMutable(made, name);
	if (made === buffer) {
		throw new TypeError(
			"ArrayBuffer subclass returned this from species constructor"
		);
	}
	if (runtime.bufferLength(made) < count) {
		throw new TypeError("Species constructor returned a too small ArrayBuffer");
	}
	checkAttached(buffer, name);
	// Making the slice may have made the buffer shorter.
	const left = runtime.bufferLength(buffer) - from;
	if (left > 0) {
		runtime.copyBuffer(made, 0, buffer, from, left < count ? left : count);
	}
	return made;
};

/**
 * `ArrayBufferCopyAndDetach`.
 * @param {unknown} value `this` of a method
 * @param {unknown} length how many bytes the new buffer has
 * @param {boolean} keepsMaximum whether it may be resized as the old one
 * @param {string} name the method, for the messages
 * @returns {ArrayBuffer} the new buffer
 */
const transfer = (value, length, keepsMaximum, name) => {
	const buffer = checkBuffer(value, CLASS_ARRAY_BUFFER, name);
	const count =
		length === undefined
			? runtime.bufferLength(buffer)
			: toIndex(length, "Invalid array buffer length");
	checkAttached(buffer, name);
	checkMutable(buffer, name);
	if (!runtime.freeView(buffer)) {
		throw new TypeError(
			"Cannot detach an ArrayBuffer whose typed array strict code has"
		);
	}
	const maximum = keepsMaximum ? runtime.bufferMaximum(buffer) : -1;
	if (maximum !== -1 && count > maximum) {
		throw new RangeError("Invalid array buffer length");
	}
	const moved = runtime.moveBytes(buffer, count, maximum);
	if (moved === undefined) {
		throw new RangeError("Array buffer allocation failed");
	}
	const made = runtime.newObject(bufferPrototype, CLASS_ARRAY_BUFFER);
	runtime.setData(made, moved);
	return made;
};

/**
 * @param {number} length what `bufferLength` or `bufferMaximum` gives
 * @returns {number} it, `0` for a detached buffer
 */
const orZero = (length) => (length === -1 ? 0 : length);

/**
 * @param {object} buffer a buffer
 * @returns {number} how many bytes it may grow to
 */
const maximumOf = (buffer) =>
	runtime.bufferLength(buffer) === -1
		? 0
		: runtime.bufferMaximum(buffer) === -1
			? runtime.bufferLength(buffer)
			: runtime.bufferMaximum(buffer);

defineMethods(bufferPrototype, {
	get byteLength() {
		return orZero(
			runtime.bufferLength(
				checkBuffer(
					this,
					CLASS_ARRAY_BUFFER,
					"get ArrayBuffer.prototype.byteLength"
				)
			)
		);
	},
	get detached() {
		return isDetached(
			checkBuffer(
				this,
				CLASS_ARRAY_BUFFER,
				"get ArrayBuffer.prototype.detached"
			)
		);
	},
	get immutable() {
		return runtime.isImmutable(
			checkBuffer(
				this,
				CLASS_ARRAY_BUFFER,
				"get ArrayBuffer.prototype.immutable"
			)
		);
	},
	get maxByteLength() {
		return maximumOf(
			checkBuffer(
				this,
				CLASS_ARRAY_BUFFER,
				"get ArrayBuffer.prototype.maxByteLength"
			)
		);
	},
	get resizable() {
		return (
			runtime.bufferMaximum(
				checkBuffer(
					this,
					CLASS_ARRAY_BUFFER,
					"get ArrayBuffer.prototype.resizable"
				)
			) !== -1
		);
	},
	resize(length) {
		const name = "ArrayBuffer.prototype.resize";
		const buffer = checkBuffer(this, CLASS_ARRAY_BUFFER, name);
		if (runtime.bufferMaximum(buffer) === -1) {
			throw new TypeError(
				`Method ${name} called on incompatible receiver ${showPlain(buffer)}`
			);
		}
		const count = toIndex(length, `${name}: Invalid length parameter`);
		checkAttached(buffer, name);
		if (count > runtime.bufferMaximum(buffer)) {
			throw new RangeError(`${name}: Invalid length parameter`);
		}
		if (!runtime.resizeBytes(buffer, count)) {
			throw new RangeError("Array buffer allocation failed");
		}
	},
	slice(start, end) {
		const name = "ArrayBuffer.prototype.slice";
		const buffer = checkBuffer(this, CLASS_ARRAY_BUFFER, name);
		checkAttached(buffer, name);
		return slice(buffer, start, end, CLASS_ARRAY_BUFFER, name);
	},
	sliceToImmutable(start, end) {
		const name = "ArrayBuffer.prototype.sliceToImmutable";
		const buffer = checkBuffer(this, CLASS_ARRAY_BUFFER, name);
		checkAttached(buffer, name);
		const length = runtime.bufferLength(buffer);
		const from = toRelative(start, length, 0);
		const to = toRelative(end, length, length);
		checkAttached(buffer, name);
		if (runtime.bufferLength(buffer) < to) {
			throw new RangeError("Invalid array buffer length");
		}
		const count = to > from ? to - from : 0;
		const made = newBuffer(count);
		runtime.copyBuffer(made, 0, buffer, from, count);
		runtime.makeImmutable(made);
		return made;
	},
	transfer(length = undefined) {
		return transfer(this, length, true, "ArrayBuffer.prototype.transfer");
	},
	transferToFixedLength(length = undefined) {
		return transfer(
			this,
			length,
			false,
			"ArrayBuffer.prototype.transferToFixedLength"
		);
	},
	transferToImmutable(length = undefined) {
		const made = transfer(
			this,
			length,
			false,
			"ArrayBuffer.prototype.transferToImmutable"
		);
		runtime.makeImmutable(made);
		return made;
	}
});
defineTag(bufferPrototype, "ArrayBuffer");

defineMethods(sharedPrototype, {
	get byteLength() {
		return runtime.bufferLength(
			checkBuffer(
				this,
				CLASS_SHARED_ARRAY_BUFFER,
				"get SharedArrayBuffer.prototype.byteLength"
			)
		);
	},
	grow(length) {
		const name = "SharedArrayBuffer.prototype.grow";
		const buffer = checkBuffer(this, CLASS_SHARED_ARRAY_BUFFER, name);
		if (runtime.bufferMaximum(buffer) === -1) {
			throw new TypeError(
				`Method ${name} called on incompatible receiver ${showPlain(buffer)}`
			);
		}
		const count = toIndex(length, `${name}: Invalid length parameter`);
		if (
			count > runtime.bufferMaximum(buffer) ||
			count < runtime.bufferLength(buffer)
		) {
			throw new RangeError(`${name}: Invalid length parameter`);
		}
		if (!runtime.resizeBytes(buffer, count)) {
			throw new RangeError("Array buffer allocation failed");
		}
	},
	get growable() {
		return (
			runtime.bufferMaximum(
				checkBuffer(
					this,
					CLASS_SHARED_ARRAY_BUFFER,
					"get SharedArrayBuffer.prototype.growable"
				)
			) !== -1
		);
	},
	get maxByteLength() {
		return maximumOf(
			checkBuffer(
				this,
				CLASS_SHARED_ARRAY_BUFFER,
				"get SharedArrayBuffer.prototype.maxByteLength"
			)
		);
	},
	slice(start, end) {
		const name = "SharedArrayBuffer.prototype.slice";
		return slice(
			checkBuffer(this, CLASS_SHARED_ARRAY_BUFFER, name),
			start,
			end,
			CLASS_SHARED_ARRAY_BUFFER,
			name
		);
	}
});
defineTag(sharedPrototype, "SharedArrayBuffer");

// `DataView`

defineConstructor(
	"DataView",
	1,
	function (buffer, byteOffset = undefined, byteLength = undefined) {
		if (new.target === undefined) {
			throw new TypeError("Constructor DataView requires 'new'");
		}
		if (!isBuffer(buffer)) {
			throw new TypeError(
				"First argument to DataView constructor must be an ArrayBuffer"
			);
		}
		const outside = `Start offset ${showPlain(byteOffset)} is outside the bounds of the buffer`;
		const offset = toIndex(byteOffset, outside);
		checkAttached(buffer, "DataView constructor");
		// Converting the length may detach it, which is looked for only after.
		const total = runtime.bufferLength(buffer);
		if (offset > total) throw new RangeError(outside);
		let length = -1;
		if (byteLength !== undefined) {
			length = toIndex(
				byteLength,
				`Invalid DataView length ${showPlain(byteLength)}`
			);
			if (offset + length > total) {
				throw new RangeError(`Invalid DataView length ${length}`);
			}
		} else if (runtime.bufferMaximum(buffer) === -1) {
			length = total - offset;
		}
		const view = runtime.createFrom(
			new.target,
			DATA_VIEW_PROTOTYPE,
			CLASS_DATA_VIEW
		);
		checkAttached(buffer, "DataView constructor");
		const count = runtime.bufferLength(buffer);
		if (offset > count) throw new RangeError(outside);
		if (length !== -1 && offset + length > count) {
			throw new RangeError(`Invalid DataView length ${length}`);
		}
		runtime.setView(view, buffer, offset, length);
		return view;
	},
	dataViewPrototype
);

/**
 * @param {unknown} value `this` of a method
 * @param {string} name the method's name
 * @returns {DataView} it
 */
const checkDataView = (value, name) =>
	checkBuffer(value, CLASS_DATA_VIEW, `DataView.prototype.${name}`);

/**
 * @param {DataView} view a view
 * @param {string} name what is to be done with it
 * @returns {number} how many bytes it has now
 */
const countBytes = (view, name) => {
	const length = runtime.viewLength(view);
	if (length !== -1) return length;
	checkAttached(runtime.dataOf(view), `DataView.prototype.${name}`);
	throw new TypeError(
		`Invalid DataView accessor ${name}: an underlying ArrayBuffer was resized out of bounds`
	);
};

defineMethods(dataViewPrototype, {
	get buffer() {
		return runtime.dataOf(
			checkBuffer(this, CLASS_DATA_VIEW, "get DataView.prototype.buffer")
		);
	},
	get byteLength() {
		return orZero(
			runtime.viewLength(
				checkBuffer(this, CLASS_DATA_VIEW, "get DataView.prototype.byteLength")
			)
		);
	},
	get byteOffset() {
		return runtime.viewLength(
			checkBuffer(this, CLASS_DATA_VIEW, "get DataView.prototype.byteOffset")
		) === -1
			? 0
			: runtime.viewOffset(this);
	}
});

const OUTSIDE = "Offset is outside the bounds of the DataView";

/**
 * @param {DataView} view a view
 * @param {number} at a place in it
 * @param {number} size how many bytes are read or written there
 * @param {string} name the method's name
 * @returns {number} that place in its buffer
 */
const placeIn = (view, at, size, name) => {
	if (at + size > countBytes(view, name)) throw new RangeError(OUTSIDE);
	return at + runtime.viewOffset(view);
};

/**
 * Defines the two methods of one kind of element.
 * @param {string} name what they are named after
 * @param {number} kind the class of the typed array of such elements
 * @param {number} size how many bytes one has
 * @returns {void}
 */
const defineAccess = (name, kind, size) => {
	const read = `get${name}`;
	const write = `set${name}`;
	defineMethods(dataViewPrototype, {
		[read](byteOffset, littleEndian = undefined) {
			const view = checkDataView(this, read);
			const at = toIndex(byteOffset, OUTSIDE);
			const isLittle = runtime.toBoolean(littleEndian);
			const place = placeIn(view, at, size, read);
			return runtime.readBytes(
				runtime.dataOf(view),
				place,
				kind,
				size,
				isLittle
			);
		},
		[write](byteOffset, value, littleEndian = undefined) {
			const view = checkDataView(this, write);
			checkMutable(runtime.dataOf(view), `DataView.prototype.${write}`);
			const at = toIndex(byteOffset, OUTSIDE);
			const element = runtime.toElement(kind, value);
			const isLittle = runtime.toBoolean(littleEndian);
			const place = placeIn(view, at, size, write);
			runtime.writeBytes(
				runtime.dataOf(view),
				place,
				kind,
				size,
				isLittle,
				element
			);
		}
	});
};
defineAccess("Int8", 93, 1);
defineAccess("Uint8", 94, 1);
defineAccess("Int16", 96, 2);
defineAccess("Uint16", 97, 2);
defineAccess("Float16", 98, 2);
defineAccess("Int32", 99, 4);
defineAccess("Uint32", 100, 4);
defineAccess("Float32", 101, 4);
defineAccess("Float64", 102, 8);
defineAccess("BigInt64", 103, 8);
defineAccess("BigUint64", 104, 8);
defineTag(dataViewPrototype, "DataView");

module.exports = {
	CLASS_SHARED_ARRAY_BUFFER,
	isBuffer,
	newBuffer,
	speciesOf,
	toIndex,
	toRelative
};
