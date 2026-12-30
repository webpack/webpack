/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `buffer`: `Buffer`, a `Uint8Array` that reads and writes text and numbers.
 */

const { checkString, makeError, outOfRange, wrongType } = require("./errors");
const types = require("./types");

const MAXIMUM_LENGTH = 1073741824;
const INSPECT_MAX_BYTES = 50;
const ALPHABET =
	"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

class FastBuffer extends Uint8Array {}

/**
 * @param {number} length how many bytes
 * @returns {Buffer} a buffer of zeros
 */
const newBuffer = (length) => new FastBuffer(length);

/**
 * @param {unknown} size an argument
 * @returns {void}
 */
const checkSize = (size) => {
	if (typeof size !== "number") throw wrongType("size", "number", size);
	if (!(size >= 0 && size <= MAXIMUM_LENGTH)) {
		throw outOfRange("size", `>= 0 && <= ${Number.MAX_SAFE_INTEGER}`, size);
	}
};

/** @type {number[]} */
const DIGITS = [];
for (let i = 0; i < 256; i++) {
	const unit = String.fromCharCode(i);
	const at = ALPHABET.indexOf(unit);
	DIGITS.push(
		at !== -1
			? at
			: unit === "+" || unit === "-"
				? 62
				: unit === "/" || unit === "_"
					? 63
					: -1
	);
}

/**
 * How a text and bytes are turned into each other.
 * @typedef {object} Encoding
 * @property {string} name its name
 * @property {(text: string) => number} count how many bytes a text takes
 * @property {(text: string, bytes: Uint8Array, offset: number, length: number) => number} write writes a text's start, giving how many bytes that took
 * @property {(bytes: Uint8Array, start: number, end: number) => string} read reads a text
 */

/**
 * @param {string} name its name
 * @param {number} mask what is kept of a byte that is read
 * @returns {Encoding} an encoding of one byte a unit
 */
const singleByte = (name, mask) => ({
	name,
	count: (text) => text.length,
	write(text, bytes, offset, length) {
		const count = Math.min(text.length, length);
		runtime.writeUnits(text, bytes, offset, count, 1);
		return count;
	},
	read(bytes, start, end) {
		if (mask === 255) return runtime.readUnits(bytes, start, end - start, 1);
		const masked = new Uint8Array(end - start);
		for (let i = start; i < end; i++) masked[i - start] = bytes[i] & mask;
		return runtime.readUnits(masked, 0, masked.length, 1);
	}
});

/**
 * @param {string} name its name
 * @param {boolean} isUrl whether it is the alphabet for URLs, without padding
 * @returns {Encoding} base64
 */
const base64 = (name, isUrl) => ({
	name,
	count(text) {
		let { length } = text;
		while (length > 0 && text[length - 1] === "=" && text.length - length < 2) {
			length--;
		}
		return (length * 3) >>> 2;
	},
	write(text, bytes, offset, length) {
		let word = 0;
		let count = 0;
		let written = 0;
		for (let i = 0; i < text.length && written < length; i++) {
			const unit = text.charCodeAt(i);
			if (unit === 61) break;
			const digit = DIGITS[unit & 255];
			if (digit === -1) continue;
			word = ((word << 6) | digit) & 0xffffff;
			if (++count === 1) continue;
			bytes[offset + written++] =
				word >> (count === 2 ? 4 : count === 3 ? 2 : 0);
			if (count === 4) count = 0;
		}
		return written;
	},
	read: (bytes, start, end) =>
		Uint8Array.prototype.toBase64.call(
			new Uint8Array(bytes.buffer, bytes.byteOffset + start, end - start),
			isUrl ? { alphabet: "base64url", omitPadding: true } : undefined
		)
});

/** @type {Encoding[]} */
const ENCODINGS = [
	{
		name: "utf8",
		count: (text) => runtime.utf8Length(text),
		write: (text, bytes, offset, length) =>
			runtime.writeUtf8(text, bytes, offset, length),
		read: (bytes, start, end) => runtime.readUtf8(bytes, start, end, false)
	},
	{
		name: "utf16le",
		count: (text) => text.length * 2,
		write(text, bytes, offset, length) {
			const count = Math.min(text.length, length >> 1);
			runtime.writeUnits(text, bytes, offset, count, 2);
			return count * 2;
		},
		read: (bytes, start, end) =>
			runtime.readUnits(bytes, start, (end - start) >> 1, 2)
	},
	singleByte("latin1", 255),
	singleByte("ascii", 127),
	base64("base64", false),
	base64("base64url", true),
	{
		name: "hex",
		count: (text) => text.length >>> 1,
		write(text, bytes, offset, length) {
			const count = Math.min(text.length >>> 1, length);
			for (let i = 0; i < count; i++) {
				const byte = runtime.readHexadecimal(text, i * 2, 2);
				if (byte === -1) return i;
				bytes[offset + i] = byte;
			}
			return count;
		},
		read: (bytes, start, end) =>
			Uint8Array.prototype.toHex.call(
				new Uint8Array(bytes.buffer, bytes.byteOffset + start, end - start)
			)
	}
];
const [UTF8] = ENCODINGS;

/** @type {Map<string, Encoding>} */
const BY_NAME = new Map(ENCODINGS.map((item) => [item.name, item]));
for (const [name, other] of [
	["utf-8", "utf8"],
	["ucs2", "utf16le"],
	["ucs-2", "utf16le"],
	["utf-16le", "utf16le"],
	["binary", "latin1"]
]) {
	BY_NAME.set(name, /** @type {Encoding} */ (BY_NAME.get(other)));
}

/**
 * @param {unknown} name an encoding's name, any case
 * @returns {Encoding | undefined} the encoding
 */
const findEncoding = (name) => {
	if (name === undefined || name === null || name === "") return UTF8;
	return BY_NAME.get(name) || BY_NAME.get(`${name}`.toLowerCase());
};

/**
 * @param {unknown} name an encoding's name
 * @returns {Encoding} the encoding
 */
const encodingOf = (name) => {
	const encoding = findEncoding(name);
	if (encoding === undefined) {
		throw makeError(
			TypeError,
			"ERR_UNKNOWN_ENCODING",
			`Unknown encoding: ${name}`
		);
	}
	return encoding;
};

/**
 * @param {string} text a text
 * @param {unknown} name the encoding's name
 * @returns {Buffer} its bytes
 */
const fromText = (text, name) => {
	const encoding = typeof name === "string" ? encodingOf(name) : UTF8;
	const buffer = newBuffer(encoding.count(text));
	const written = encoding.write(text, buffer, 0, buffer.length);
	return written === buffer.length ? buffer : buffer.subarray(0, written);
};

/**
 * @param {ArrayLike<number>} list some numbers
 * @returns {Buffer} them as bytes
 */
const fromList = (list) => {
	const length = list.length > 0 ? Math.trunc(Number(list.length)) || 0 : 0;
	const buffer = newBuffer(length);
	if (types.isTypedArray(list)) buffer.set(list);
	else for (let i = 0; i < length; i++) buffer[i] = list[i];
	return buffer;
};

/**
 * @param {object} source an object
 * @returns {Buffer | undefined} its bytes, `undefined` when it has none
 */
const fromObject = (source) => {
	if (source.length !== undefined || types.isAnyArrayBuffer(source.buffer)) {
		return typeof source.length === "number" ? fromList(source) : newBuffer(0);
	}
	return source.type === "Buffer" && Array.isArray(source.data)
		? fromList(source.data)
		: undefined;
};

/**
 * @param {ArrayBufferLike} buffer a buffer
 * @param {unknown} byteOffset the first byte
 * @param {unknown} length how many
 * @returns {Buffer} a view of them
 */
const fromArrayBuffer = (buffer, byteOffset, length) => {
	let offset = 0;
	if (byteOffset !== undefined) {
		offset = Number(byteOffset);
		if (Number.isNaN(offset)) offset = 0;
	}
	const most = buffer.byteLength - offset;
	if (most < 0) {
		throw makeError(
			RangeError,
			"ERR_BUFFER_OUT_OF_BOUNDS",
			'"offset" is outside of buffer bounds'
		);
	}
	if (length === undefined) return new FastBuffer(buffer, offset, most);
	const count = Number(length);
	if (count > most) {
		throw makeError(
			RangeError,
			"ERR_BUFFER_OUT_OF_BOUNDS",
			'"length" is outside of buffer bounds'
		);
	}
	return new FastBuffer(buffer, offset, count > 0 ? count : 0);
};

/**
 * @param {unknown} value a text, numbers, or what holds some
 * @param {unknown} encodingOrOffset the text's encoding, or the first byte of a buffer
 * @param {unknown} length how many bytes of a buffer
 * @returns {Buffer} its bytes
 */
const from = function (value, encodingOrOffset, length) {
	if (typeof value === "string") return fromText(value, encodingOrOffset);
	if (typeof value === "object" && value !== null) {
		if (types.isAnyArrayBuffer(value)) {
			return fromArrayBuffer(value, encodingOrOffset, length);
		}
		const held = value.valueOf && value.valueOf();
		if (
			held !== null &&
			held !== undefined &&
			held !== value &&
			(typeof held === "string" || typeof held === "object")
		) {
			return from(held, encodingOrOffset, length);
		}
		const buffer = fromObject(value);
		if (buffer !== undefined) return buffer;
		if (typeof value[Symbol.toPrimitive] === "function") {
			const primitive = value[Symbol.toPrimitive]("string");
			if (typeof primitive === "string") {
				return fromText(primitive, encodingOrOffset);
			}
		}
	}
	throw makeError(
		TypeError,
		"ERR_INVALID_ARG_TYPE",
		`The first argument must be of type string or an instance of Buffer, ArrayBuffer, or Array or an Array-like Object.${require("./errors").received(value)}`
	);
};

/**
 * @param {unknown} value a size, or what `Buffer.from` takes
 * @param {unknown=} encodingOrOffset as `Buffer.from` has it
 * @param {unknown=} length as `Buffer.from` has it
 * @returns {Buffer} the buffer
 */
function Buffer(value, encodingOrOffset, length) {
	if (typeof value === "number") {
		if (typeof encodingOrOffset === "string") {
			throw wrongType("string", "string", value);
		}
		checkSize(value);
		return newBuffer(value);
	}
	return from(value, encodingOrOffset, length);
}
Object.setPrototypeOf(Buffer, Uint8Array);
Object.defineProperty(Buffer, "prototype", {
	value: FastBuffer.prototype,
	writable: false
});
Object.defineProperty(FastBuffer.prototype, "constructor", {
	value: Buffer,
	configurable: true,
	writable: true
});

/**
 * @param {unknown} value any value
 * @returns {boolean} whether it holds bytes
 */
const isBytes = (value) => types.isUint8Array(value);

/**
 * @param {Uint8Array} first some bytes
 * @param {Uint8Array} second others
 * @returns {number} `-1`, `0` or `1` as the first come before, are the same or come after
 */
const compareBytes = (first, second) => {
	const length = Math.min(first.length, second.length);
	for (let i = 0; i < length; i++) {
		if (first[i] !== second[i]) return first[i] < second[i] ? -1 : 1;
	}
	return first.length === second.length
		? 0
		: first.length < second.length
			? -1
			: 1;
};

/**
 * @param {unknown} value a place given to a method
 * @param {number} missing what it is when left out
 * @returns {number} it, an integer
 */
const toPlace = (value, missing) => {
	if (value === undefined) return missing;
	const place = Math.trunc(Number(value));
	return Number.isNaN(place) ? 0 : place;
};

/**
 * @param {Buffer} buffer where to look
 * @param {unknown} value what for
 * @param {unknown} byteOffset where to start
 * @param {unknown} encoding the encoding of a text
 * @param {boolean} isForward whether from there on, or back
 * @returns {number} where it is, `-1` when nowhere
 */
const search = (buffer, value, byteOffset, encoding, isForward) => {
	let name = encoding;
	let start = byteOffset;
	if (typeof start === "string") {
		name = start;
		start = undefined;
	}
	const { length } = buffer;
	start = Number(start);
	if (Number.isNaN(start)) start = isForward ? 0 : length;
	start = Math.trunc(start);
	if (start < 0) start += length;
	/** @type {Uint8Array | undefined} */
	let bytes;
	let step = 1;
	if (typeof value === "string") {
		const known = encodingOf(name);
		bytes = fromText(value, known.name);
		if (known.name === "utf16le") step = 2;
	} else if (isBytes(value)) {
		bytes = value;
		if (findEncoding(name) === BY_NAME.get("utf16le")) step = 2;
	} else if (typeof value === "number") {
		const byte = value & 255;
		return isForward
			? Uint8Array.prototype.indexOf.call(buffer, byte, Math.max(start, 0))
			: start < 0
				? -1
				: Uint8Array.prototype.lastIndexOf.call(buffer, byte, start);
	} else {
		throw wrongType(
			"value",
			["number", "string", "Buffer", "Uint8Array"],
			value
		);
	}
	if (start < 0) {
		if (!isForward) return -1;
		start = 0;
	}
	const last = length - bytes.length;
	if (bytes.length === 0) return Math.min(start, length);
	if (!isForward && start > last) start = last;
	for (let i = start; i >= 0 && i <= last; i += isForward ? 1 : -1) {
		if (step === 2 && i % 2 !== 0) continue;
		let same = 0;
		while (same < bytes.length && buffer[i + same] === bytes[same]) same++;
		if (same === bytes.length) return i;
	}
	return -1;
};

/**
 * @param {string} name an argument
 * @param {unknown} value it
 * @param {number=} least the least it may be
 * @param {number=} most the most
 * @returns {void}
 */
const checkInteger = (
	name,
	value,
	least = -Number.MAX_SAFE_INTEGER,
	most = Number.MAX_SAFE_INTEGER
) => {
	if (typeof value !== "number") throw wrongType(name, "number", value);
	if (!Number.isInteger(value)) throw outOfRange(name, "an integer", value);
	if (value < least || value > most) {
		throw outOfRange(name, `>= ${least} && <= ${most}`, value);
	}
};

const methods = {
	toString(encoding, start, end) {
		if (arguments.length === 0) {
			return runtime.readUtf8(this, 0, this.length, false);
		}
		const { length } = this;
		let from = start === undefined ? 0 : Math.trunc(Number(start)) || 0;
		if (from < 0) from = 0;
		if (from >= length) return "";
		let to = end === undefined ? length : Math.trunc(Number(end)) || 0;
		if (to > length) to = length;
		if (to <= from) return "";
		const known = findEncoding(encoding);
		if (known === undefined) {
			throw makeError(
				TypeError,
				"ERR_UNKNOWN_ENCODING",
				`Unknown encoding: ${encoding}`
			);
		}
		return known.read(this, from, to);
	},
	toLocaleString(encoding, start, end) {
		return this.toString(encoding, start, end);
	},
	toJSON() {
		return { type: "Buffer", data: [...this] };
	},
	equals(other) {
		if (!isBytes(other)) {
			throw wrongType("otherBuffer", ["Buffer", "Uint8Array"], other);
		}
		return this === other || compareBytes(this, other) === 0;
	},
	compare(target, targetStart, targetEnd, sourceStart, sourceEnd) {
		if (!isBytes(target)) {
			throw wrongType("target", ["Buffer", "Uint8Array"], target);
		}
		const bounds = [
			["targetStart", targetStart, 0, target.length],
			["targetEnd", targetEnd, target.length, target.length],
			["sourceStart", sourceStart, 0, this.length],
			["sourceEnd", sourceEnd, this.length, this.length]
		].map(([name, value, missing, most], i) => {
			if (value === undefined) return missing;
			checkInteger(
				name,
				value,
				0,
				i % 2 === 1 ? most : Number.MAX_SAFE_INTEGER
			);
			return value;
		});
		const [from, to, start, end] = bounds;
		if (start >= end) return from >= to ? 0 : -1;
		if (from >= to) return 1;
		return compareBytes(
			Uint8Array.prototype.subarray.call(this, start, end),
			target.subarray(from, to)
		);
	},
	indexOf(value, byteOffset, encoding) {
		return search(this, value, byteOffset, encoding, true);
	},
	lastIndexOf(value, byteOffset, encoding) {
		return search(this, value, byteOffset, encoding, false);
	},
	includes(value, byteOffset, encoding) {
		return search(this, value, byteOffset, encoding, true) !== -1;
	},
	copy(target, targetStart, sourceStart, sourceEnd) {
		if (!isBytes(target)) {
			throw wrongType("target", ["Buffer", "Uint8Array"], target);
		}
		const to = toPlace(targetStart, 0);
		const start = toPlace(sourceStart, 0);
		let end = toPlace(sourceEnd, this.length);
		if (to < 0) throw outOfRange("targetStart", ">= 0", to);
		if (start < 0 || start > this.length) {
			throw outOfRange("sourceStart", `>= 0 && <= ${this.length}`, start);
		}
		if (end < 0) throw outOfRange("sourceEnd", ">= 0", end);
		if (to >= target.length || start >= end) return 0;
		if (end > this.length) end = this.length;
		if (end - start > target.length - to) end = start + target.length - to;
		Uint8Array.prototype.set.call(
			target,
			Uint8Array.prototype.subarray.call(this, start, end),
			to
		);
		return end - start;
	},
	fill(value, offset, end, encoding) {
		let from = offset;
		let to = end;
		let name = encoding;
		if (typeof from === "string") {
			name = from;
			from = 0;
			to = this.length;
		} else if (typeof to === "string") {
			name = to;
			to = this.length;
		}
		if (from === undefined) from = 0;
		else checkInteger("offset", from, 0);
		if (to === undefined) to = this.length;
		else checkInteger("end", to, 0, this.length);
		if (typeof value !== "string" && !isBytes(value)) {
			const byte = typeof value === "boolean" ? Number(value) : value & 255;
			return Uint8Array.prototype.fill.call(this, byte, from, to);
		}
		if (typeof value === "string" && name !== undefined) {
			checkString(name, "encoding");
		}
		const bytes = typeof value === "string" ? fromText(value, name) : value;
		if (value.length === 0) {
			return Uint8Array.prototype.fill.call(this, 0, from, to);
		}
		if (bytes.length === 0) {
			throw makeError(
				TypeError,
				"ERR_INVALID_ARG_VALUE",
				`The argument 'value' is invalid. Received ${require("./util").inspect(value)}`
			);
		}
		for (let i = from; i < to; i++) this[i] = bytes[(i - from) % bytes.length];
		return this;
	},
	write(string, offset, length, encoding) {
		if (typeof string !== "string") {
			throw new TypeError("argument must be a string");
		}
		let from = offset;
		let count = length;
		let name = encoding;
		if (typeof from === "string") {
			name = from;
			from = undefined;
			count = undefined;
		} else if (typeof count === "string") {
			name = count;
			count = undefined;
		}
		if (from === undefined) from = 0;
		else checkInteger("offset", from, 0, this.length);
		const room = this.length - from;
		if (count === undefined) {
			count = room;
		} else {
			checkInteger("length", count, 0, this.length);
			if (count > room) count = room;
		}
		return encodingOf(name).write(string, this, from, count);
	},
	slice(start, end) {
		return this.subarray(start, end);
	},
	inspect() {
		const most = Math.min(INSPECT_MAX_BYTES, this.length);
		let text = Uint8Array.prototype.toHex
			.call(new Uint8Array(this.buffer, this.byteOffset, most))
			.replace(/(.{2})(?=.)/g, "$1 ");
		const left = this.length - most;
		if (left > 0) text += ` ... ${left} more byte${left > 1 ? "s" : ""}`;
		return `<${this.constructor.name} ${text}>`;
	}
};
for (const size of [2, 4, 8]) {
	methods[`swap${size * 8}`] = function () {
		if (this.length % size !== 0) {
			throw makeError(
				RangeError,
				"ERR_INVALID_BUFFER_SIZE",
				`Buffer size must be a multiple of ${size * 8}-bits`
			);
		}
		for (let i = 0; i < this.length; i += size) {
			this.subarray(i, i + size).reverse();
		}
		return this;
	};
}
for (const encoding of ENCODINGS) {
	const name = encoding.name === "utf16le" ? "ucs2" : encoding.name;
	methods[`${name}Slice`] = function (start = 0, end = this.length) {
		return encoding.read(this, start, Math.max(start, end));
	};
	methods[`${name}Write`] = function (
		string,
		offset = 0,
		length = this.length - offset
	) {
		if (typeof string !== "string") {
			throw new TypeError("argument must be a string");
		}
		return encoding.write(string, this, offset, length);
	};
}

/**
 * @param {Buffer} buffer a buffer
 * @param {unknown} offset the first byte of a number
 * @param {number} size how many it takes
 * @returns {number} the offset
 */
const checkOffset = (buffer, offset, size) => {
	const at = offset === undefined ? 0 : offset;
	if (typeof at !== "number") throw wrongType("offset", "number", at);
	const most = buffer.length - size;
	if (Number.isInteger(at) && at >= 0 && at <= most) return at;
	if (!Number.isInteger(at)) throw outOfRange("offset", "an integer", at);
	if (most < 0) {
		throw makeError(
			RangeError,
			"ERR_BUFFER_OUT_OF_BOUNDS",
			"Attempt to access memory outside buffer bounds"
		);
	}
	throw outOfRange("offset", `>= 0 and <= ${most}`, at);
};

/**
 * @param {unknown} value a number to write
 * @param {number} least the least it may be
 * @param {number} most the most
 * @param {number} size how many bytes it takes
 * @returns {void}
 */
const checkRange = (value, least, most, size) => {
	if (value >= least && value <= most) return;
	if (!(value > most || value < least)) return;
	const range =
		size > 4
			? least === 0
				? `>= 0 and < 2 ** ${size * 8}`
				: `>= -(2 ** ${size * 8 - 1}) and < 2 ** ${size * 8 - 1}`
			: size > 3 && least === 0
				? `>= 0 and <= ${most}`
				: `>= ${least} and <= ${most}`;
	throw outOfRange("value", range, value);
};

/**
 * @param {Uint8Array} bytes where a number is
 * @param {number} offset its first byte
 * @param {number} size how many it takes, at most six
 * @param {boolean} isLittle whether the low one is first
 * @param {boolean} isSigned whether it may be negative
 * @returns {number} it
 */
const readInteger = (bytes, offset, size, isLittle, isSigned) => {
	let value = 0;
	for (let i = 0; i < size; i++) {
		value = value * 256 + bytes[offset + (isLittle ? size - 1 - i : i)];
	}
	return isSigned && value >= 2 ** (size * 8 - 1)
		? value - 2 ** (size * 8)
		: value;
};

/**
 * @param {Uint8Array} bytes where a number goes
 * @param {number} value it
 * @param {number} offset its first byte
 * @param {number} size how many it takes, at most six
 * @param {boolean} isLittle whether the low one is first
 * @returns {number} the byte after it
 */
const writeInteger = (bytes, value, offset, size, isLittle) => {
	let rest = Math.trunc(value);
	if (rest < 0) rest += 2 ** (size * 8);
	for (let i = 0; i < size; i++) {
		bytes[offset + (isLittle ? i : size - 1 - i)] = rest % 256;
		rest = Math.floor(rest / 256);
	}
	return offset + size;
};

for (const isLittle of [true, false]) {
	const order = isLittle ? "LE" : "BE";
	for (const isSigned of [true, false]) {
		const kind = isSigned ? "Int" : "UInt";
		const least = (/** @type {number} */ size) =>
			isSigned ? -(2 ** (size * 8 - 1)) : 0;
		const most = (/** @type {number} */ size) =>
			2 ** (size * 8 - (isSigned ? 1 : 0)) - 1;
		for (const size of [1, 2, 4]) {
			if (size === 1 && !isLittle) continue;
			const name = `${kind}${size * 8}${size === 1 ? "" : order}`;
			methods[`read${name}`] = function (offset = 0) {
				return readInteger(
					this,
					checkOffset(this, offset, size),
					size,
					isLittle,
					isSigned
				);
			};
			methods[`write${name}`] = function (value, offset = 0) {
				const number = +value;
				checkRange(number, least(size), most(size), size);
				return writeInteger(
					this,
					Number.isNaN(number) ? 0 : number,
					checkOffset(this, offset, size),
					size,
					isLittle
				);
			};
		}
		methods[`read${kind}${order}`] = function (offset, byteLength) {
			if (offset === undefined) throw wrongType("offset", "number", offset);
			checkInteger("byteLength", byteLength, 1, 6);
			return readInteger(
				this,
				checkOffset(this, offset, byteLength),
				byteLength,
				isLittle,
				isSigned
			);
		};
		methods[`write${kind}${order}`] = function (value, offset, byteLength) {
			checkInteger("byteLength", byteLength, 1, 6);
			const number = +value;
			checkRange(number, least(byteLength), most(byteLength), byteLength);
			return writeInteger(
				this,
				number,
				checkOffset(this, offset, byteLength),
				byteLength,
				isLittle
			);
		};
		const big = isSigned ? "BigInt64" : "BigUint64";
		const bigName = `Big${kind}64${order}`;
		methods[`read${bigName}`] = function (offset = 0) {
			return new DataView(this.buffer, this.byteOffset, this.length)[
				`get${big}`
			](checkOffset(this, offset, 8), isLittle);
		};
		methods[`write${bigName}`] = function (value, offset = 0) {
			const low = isSigned ? -(2n ** 63n) : 0n;
			const high = isSigned ? 2n ** 63n - 1n : 2n ** 64n - 1n;
			if (value > high || value < low) {
				throw outOfRange(
					"value",
					isSigned
						? ">= -(2n ** 63n) and < 2n ** 63n"
						: ">= 0n and < 2n ** 64n",
					value
				);
			}
			if (typeof value !== "bigint") {
				throw new TypeError(
					"Cannot mix BigInt and other types, use explicit conversions"
				);
			}
			const at = checkOffset(this, offset, 8);
			new DataView(this.buffer, this.byteOffset, this.length)[`set${big}`](
				at,
				value,
				isLittle
			);
			return at + 8;
		};
	}
	for (const [name, size] of [
		["Float", 4],
		["Double", 8]
	]) {
		const accessor = `Float${size * 8}`;
		methods[`read${name}${order}`] = function (offset = 0) {
			return new DataView(this.buffer, this.byteOffset, this.length)[
				`get${accessor}`
			](checkOffset(this, offset, size), isLittle);
		};
		methods[`write${name}${order}`] = function (value, offset = 0) {
			const at = checkOffset(this, offset, size);
			new DataView(this.buffer, this.byteOffset, this.length)[`set${accessor}`](
				at,
				value,
				isLittle
			);
			return at + size;
		};
	}
}
for (const name of Object.keys(methods)) {
	if (name.includes("UInt")) {
		methods[name.replace("UInt", "Uint")] = methods[name];
	}
	FastBuffer.prototype[name] = methods[name];
	if (name.includes("UInt")) {
		FastBuffer.prototype[name.replace("UInt", "Uint")] = methods[name];
	}
}
FastBuffer.prototype[Symbol.for("nodejs.util.inspect.custom")] =
	methods.inspect;
Object.defineProperties(FastBuffer.prototype, {
	parent: {
		get() {
			return this.buffer;
		},
		enumerable: true
	},
	offset: {
		get() {
			return this.byteOffset;
		},
		enumerable: true
	}
});

Object.assign(Buffer, {
	poolSize: 8192,
	from,
	of: (/** @type {number[]} */ ...items) => fromList(items),
	// Functions, no methods: packages write `new Buffer.alloc(0)`.
	alloc: function alloc(
		/** @type {number} */ size,
		/** @type {unknown} */ fill,
		/** @type {unknown} */ encoding
	) {
		checkSize(size);
		const buffer = newBuffer(size);
		return fill !== undefined && fill !== 0 && size > 0
			? buffer.fill(fill, encoding)
			: buffer;
	},
	allocUnsafe: function allocUnsafe(/** @type {number} */ size) {
		checkSize(size);
		return newBuffer(size);
	},
	allocUnsafeSlow: function allocUnsafeSlow(/** @type {number} */ size) {
		checkSize(size);
		return newBuffer(size);
	},
	isBuffer: (/** @type {unknown} */ value) => value instanceof Buffer,
	compare(/** @type {unknown} */ first, /** @type {unknown} */ second) {
		if (!isBytes(first)) {
			throw wrongType("buf1", ["Buffer", "Uint8Array"], first);
		}
		if (!isBytes(second)) {
			throw wrongType("buf2", ["Buffer", "Uint8Array"], second);
		}
		return compareBytes(first, second);
	},
	isEncoding: (/** @type {unknown} */ name) =>
		typeof name === "string" &&
		name.length > 0 &&
		findEncoding(name) !== undefined,
	concat(/** @type {unknown} */ list, /** @type {unknown} */ length) {
		if (!Array.isArray(list)) throw wrongType("list", "Array", list);
		if (list.length === 0) return newBuffer(0);
		let total = 0;
		if (length === undefined) {
			for (const item of list) if (item && item.length) total += item.length;
		} else {
			checkInteger("length", length, 0);
			total = length;
		}
		const buffer = newBuffer(total);
		let at = 0;
		for (const [i, item] of list.entries()) {
			if (!isBytes(item)) {
				throw wrongType(`list[${i}]`, ["Buffer", "Uint8Array"], item);
			}
			if (at + item.length > total) {
				buffer.set(item.subarray(0, total - at), at);
				at = total;
				break;
			}
			buffer.set(item, at);
			at += item.length;
		}
		return buffer;
	},
	byteLength(/** @type {unknown} */ string, /** @type {unknown} */ encoding) {
		if (typeof string !== "string") {
			if (ArrayBuffer.isView(string) || types.isAnyArrayBuffer(string)) {
				return string.byteLength;
			}
			throw wrongType("string", ["string", "Buffer", "ArrayBuffer"], string);
		}
		return (findEncoding(encoding) || UTF8).count(string);
	}
});
Object.defineProperty(Buffer, Symbol.species, {
	get: () => FastBuffer,
	configurable: true
});

/**
 * @param {unknown} input bytes as text, a unit each
 * @returns {string} them in base64
 */
const btoa = (input) => {
	const text = `${input}`;
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) > 255) {
			const error = new Error("Invalid character");
			error.name = "InvalidCharacterError";
			error.code = 5;
			throw error;
		}
	}
	return fromText(text, "latin1").toString("base64");
};

/**
 * @param {unknown} input base64
 * @returns {string} its bytes as text, a unit each
 */
const atob = (input) => {
	const text = `${input}`.replace(/[\t\n\f\r ]/g, "");
	const bare = text.length % 4 === 0 ? text.replace(/[=]{1,2}$/, "") : text;
	if (bare.length % 4 === 1 || /[^A-Za-z\d+/]/.test(bare)) {
		const error = new Error(
			bare.length % 4 === 1 && !/[^A-Za-z\d+/]/.test(bare)
				? "The string to be decoded is not correctly encoded."
				: "Invalid character"
		);
		error.name = "InvalidCharacterError";
		error.code = 5;
		throw error;
	}
	return fromText(bare, "base64").toString("latin1");
};

module.exports = {
	Buffer,
	INSPECT_MAX_BYTES,
	SlowBuffer: (/** @type {number} */ size) => Buffer.allocUnsafeSlow(size),
	atob,
	btoa,
	constants: {
		MAX_LENGTH: MAXIMUM_LENGTH,
		MAX_STRING_LENGTH: 536870888
	},
	isAscii: (/** @type {Uint8Array} */ input) =>
		input.every((byte) => byte < 128),
	isUtf8: (/** @type {Uint8Array} */ input) =>
		runtime.readUtf8(input, 0, input.length, true) !== undefined,
	kMaxLength: MAXIMUM_LENGTH,
	kStringMaxLength: 536870888
};
