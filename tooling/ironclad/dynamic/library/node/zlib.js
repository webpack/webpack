/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore brotli zstd MEMLEVEL WINDOWBITS zstandard vernum

/**
 * `zlib`: DEFLATE, with the headers of zlib and gzip; none of Brotli or
 * Zstandard but their constants.
 */

const { Buffer } = require("./buffer");
const {
	checkFunction,
	makeError,
	notSupported,
	outOfRange,
	wrongType
} = require("./errors");
const { nextTick } = require("./process");
const { Transform } = require("./stream-duplex");
const { finished } = require("./stream-states");
const { crc32 } = require("./zlib-checksums");
const { Deflater } = require("./zlib-deflate");
const {
	EITHER,
	GZIP,
	Inflater,
	RAW,
	ZLIB,
	wrongData
} = require("./zlib-inflate");

const constants = {
	Z_NO_FLUSH: 0,
	Z_PARTIAL_FLUSH: 1,
	Z_SYNC_FLUSH: 2,
	Z_FULL_FLUSH: 3,
	Z_FINISH: 4,
	Z_BLOCK: 5,
	Z_OK: 0,
	Z_STREAM_END: 1,
	Z_NEED_DICT: 2,
	Z_ERRNO: -1,
	Z_STREAM_ERROR: -2,
	Z_DATA_ERROR: -3,
	Z_MEM_ERROR: -4,
	Z_BUF_ERROR: -5,
	Z_VERSION_ERROR: -6,
	Z_NO_COMPRESSION: 0,
	Z_BEST_SPEED: 1,
	Z_BEST_COMPRESSION: 9,
	Z_DEFAULT_COMPRESSION: -1,
	Z_FILTERED: 1,
	Z_HUFFMAN_ONLY: 2,
	Z_RLE: 3,
	Z_FIXED: 4,
	Z_DEFAULT_STRATEGY: 0,
	ZLIB_VERNUM: 4880,
	DEFLATE: 1,
	INFLATE: 2,
	GZIP: 3,
	GUNZIP: 4,
	DEFLATERAW: 5,
	INFLATERAW: 6,
	UNZIP: 7,
	BROTLI_DECODE: 8,
	BROTLI_ENCODE: 9,
	ZSTD_COMPRESS: 10,
	ZSTD_DECOMPRESS: 11,
	Z_MIN_WINDOWBITS: 8,
	Z_MAX_WINDOWBITS: 15,
	Z_DEFAULT_WINDOWBITS: 15,
	Z_MIN_CHUNK: 64,
	Z_MAX_CHUNK: Infinity,
	Z_DEFAULT_CHUNK: 16384,
	Z_MIN_MEMLEVEL: 1,
	Z_MAX_MEMLEVEL: 9,
	Z_DEFAULT_MEMLEVEL: 8,
	Z_MIN_LEVEL: -1,
	Z_MAX_LEVEL: 9,
	Z_DEFAULT_LEVEL: -1,
	BROTLI_OPERATION_PROCESS: 0,
	BROTLI_OPERATION_FLUSH: 1,
	BROTLI_OPERATION_FINISH: 2,
	BROTLI_OPERATION_EMIT_METADATA: 3,
	BROTLI_PARAM_MODE: 0,
	BROTLI_MODE_GENERIC: 0,
	BROTLI_MODE_TEXT: 1,
	BROTLI_MODE_FONT: 2,
	BROTLI_DEFAULT_MODE: 0,
	BROTLI_PARAM_QUALITY: 1,
	BROTLI_MIN_QUALITY: 0,
	BROTLI_MAX_QUALITY: 11,
	BROTLI_DEFAULT_QUALITY: 11,
	BROTLI_PARAM_LGWIN: 2,
	BROTLI_MIN_WINDOW_BITS: 10,
	BROTLI_MAX_WINDOW_BITS: 24,
	BROTLI_LARGE_MAX_WINDOW_BITS: 30,
	BROTLI_DEFAULT_WINDOW: 22,
	BROTLI_PARAM_LGBLOCK: 3,
	BROTLI_MIN_INPUT_BLOCK_BITS: 16,
	BROTLI_MAX_INPUT_BLOCK_BITS: 24,
	BROTLI_PARAM_DISABLE_LITERAL_CONTEXT_MODELING: 4,
	BROTLI_PARAM_SIZE_HINT: 5,
	BROTLI_PARAM_LARGE_WINDOW: 6,
	BROTLI_PARAM_NPOSTFIX: 7,
	BROTLI_PARAM_NDIRECT: 8,
	BROTLI_DECODER_PARAM_DISABLE_RING_BUFFER_REALLOCATION: 0,
	BROTLI_DECODER_PARAM_LARGE_WINDOW: 1,
	...Object.fromEntries([
		["ZSTD_e_continue", 0],
		["ZSTD_e_flush", 1],
		["ZSTD_e_end", 2],
		["ZSTD_c_compressionLevel", 100],
		["ZSTD_c_windowLog", 101],
		["ZSTD_d_windowLogMax", 100]
	]),
	ZSTD_CLEVEL_DEFAULT: 3
};

/** @type {Record<string | number, string | number>} */
const codes = {
	Z_OK: 0,
	Z_STREAM_END: 1,
	Z_NEED_DICT: 2,
	Z_ERRNO: -1,
	Z_STREAM_ERROR: -2,
	Z_DATA_ERROR: -3,
	Z_MEM_ERROR: -4,
	Z_BUF_ERROR: -5,
	Z_VERSION_ERROR: -6
};
for (const name of Object.keys(codes)) codes[codes[name]] = name;

const FLUSH = Symbol("kFlushFlag");
// Which of two flushes does more.
const ORDER = [0, 2, 3, 4, 5, 1];

/**
 * @param {unknown} value an option
 * @param {string} name its name
 * @param {number} least the least it may be
 * @param {number} most the most it may be
 * @param {number=} fallback what it is when it is not given
 * @returns {number} the option
 */
const inRange = (value, name, least, most, fallback) => {
	if (value === undefined || Number.isNaN(value)) return fallback;
	if (typeof value !== "number") throw wrongType(name, "number", value);
	if (!Number.isFinite(value) || value < least || value > most) {
		throw outOfRange(
			name,
			Number.isFinite(value) ? `>= ${least} and <= ${most}` : "a finite number",
			value
		);
	}
	return value;
};

/**
 * @param {unknown} data what is given to be read or written
 * @returns {Uint8Array} its bytes
 */
const bytesOf = (data) => {
	if (typeof data === "string") return Buffer.from(data);
	if (ArrayBuffer.isView(data)) {
		return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
	}
	if (data instanceof ArrayBuffer || data instanceof SharedArrayBuffer) {
		return new Uint8Array(data);
	}
	throw wrongType(
		"buffer",
		["string", "Buffer", "TypedArray", "DataView", "ArrayBuffer"],
		data
	);
};

/**
 * What all the classes here are.
 * @this {Zlib}
 * @param {object | undefined} options its options
 * @param {number} mode which class it is, as `constants` numbers them
 * @returns {void}
 */
function Zlib(options, mode) {
	const given = options || {};
	const isWriter = mode === 1 || mode === 3 || mode === 5;
	const format = mode === 7 ? EITHER : mode < 3 ? ZLIB : mode < 5 ? GZIP : RAW;
	const windowBits =
		!isWriter && mode !== 6 && !given.windowBits
			? 0
			: inRange(
					given.windowBits === null ? undefined : given.windowBits,
					"options.windowBits",
					mode === 3 ? 9 : 8,
					15,
					15
				);
	const level = inRange(given.level, "options.level", -1, 9, -1);
	const memoryLevel = inRange(given.memLevel, "options.memLevel", 1, 9, 8);
	const strategy = inRange(given.strategy, "options.strategy", 0, 4, 0);
	let { dictionary } = given;
	if (dictionary !== undefined) {
		if (typeof dictionary === "string" || dictionary === null) {
			throw wrongType(
				"options.dictionary",
				["Buffer", "TypedArray", "DataView", "ArrayBuffer"],
				dictionary
			);
		}
		dictionary = bytesOf(dictionary);
	}
	const chunkSize = inRange(
		given.chunkSize,
		"options.chunkSize",
		64,
		Number.MAX_SAFE_INTEGER,
		16384
	);
	this._defaultFlushFlag = inRange(given.flush, "options.flush", 0, 5, 0);
	this._finishFlushFlag = inRange(
		given.finishFlush,
		"options.finishFlush",
		0,
		5,
		4
	);
	this._maxOutputLength = inRange(
		given.maxOutputLength,
		"options.maxOutputLength",
		1,
		Number.MAX_SAFE_INTEGER,
		Number.MAX_SAFE_INTEGER
	);
	this._defaultFullFlushFlag = 3;
	this._chunkSize = chunkSize;
	this._outOffset = 0;
	this._info = given.info;
	this._level = level;
	this._strategy = strategy;
	this._mode = mode;
	this._rejectGarbageAfterEnd = given.rejectGarbageAfterEnd === true;
	this.bytesWritten = 0;
	Reflect.apply(Transform, this, [
		{
			autoDestroy: true,
			...given,
			encoding: null,
			objectMode: false,
			writableObjectMode: false,
			readableObjectMode: false
		}
	]);
	Object.defineProperty(this, "_handle", {
		value: isWriter
			? new Deflater(
					format,
					level,
					windowBits,
					memoryLevel,
					strategy,
					dictionary
				)
			: new Inflater(format, windowBits, dictionary),
		configurable: true,
		enumerable: false,
		writable: true
	});
	this._isWriter = isWriter;
	// Whether the data is whole, after which more may follow.
	this._isWhole = false;
}
Object.setPrototypeOf(Zlib.prototype, Transform.prototype);
Object.setPrototypeOf(Zlib, Transform);

/**
 * Reads or writes some bytes.
 * @param {Zlib} stream a stream
 * @param {Uint8Array} bytes the bytes
 * @param {number} flush how much is to be written now
 * @returns {Uint8Array[]} what comes of them; what is wrong is thrown
 */
const run = (stream, bytes, flush) => {
	const { _handle: handle, _isWriter: isWriter, _mode: mode } = stream;
	if (isWriter) {
		stream.bytesWritten += bytes.length;
		const output = handle.push(bytes, flush);
		return output.length > 0 ? [output] : [];
	}
	/** @type {Uint8Array[]} */
	const outputs = [];
	let rest = bytes;
	for (;;) {
		if (stream._isWhole) {
			// Another gzip may follow the first; anything else is no part of it.
			if (rest.length === 0) break;
			const isGzip = (mode === 4 || mode === 7) && handle.isGzip;
			if (!isGzip || rest[0] === 0) {
				if (stream._rejectGarbageAfterEnd) {
					throw makeError(
						TypeError,
						"ERR_TRAILING_JUNK_AFTER_STREAM_END",
						"Trailing junk found after the end of the compressed stream"
					);
				}
				stream._hasGarbage = true;
				break;
			}
			handle.reset();
			stream._isWhole = false;
		}
		const { output, isDone, rest: left } = handle.push(rest);
		stream.bytesWritten += rest.length - left.length;
		if (output.length > 0) outputs.push(output);
		rest = left;
		stream._isWhole = isDone;
		if (!isDone) break;
	}
	if (!stream._isWhole && flush === 4) {
		throw wrongData("unexpected end of file", -5, "Z_BUF_ERROR");
	}
	return outputs;
};

const tooLarge = (/** @type {number} */ most) =>
	makeError(
		RangeError,
		"ERR_BUFFER_TOO_LARGE",
		`Cannot create a Buffer larger than ${most} bytes`
	);

const zlibMethods = {
	_transform(chunk, _encoding, callback) {
		if (!this._handle) {
			nextTick(callback);
			return;
		}
		let flush =
			chunk[FLUSH] === undefined ? this._defaultFlushFlag : chunk[FLUSH];
		if (this.writableEnded && this.writableLength === chunk.byteLength) {
			const last = this._finishFlushFlag;
			if (ORDER[last] > ORDER[flush]) flush = last;
		}
		this._give(chunk, flush, callback);
	},
	_flush(callback) {
		this._transform(Buffer.alloc(0), "", callback);
	},
	_final(callback) {
		callback();
	},
	_give(chunk, flush, callback) {
		// What it makes comes later, as that of the threads of Node.js does.
		setImmediate(() => {
			if (this.destroyed) {
				callback();
				return;
			}
			let outputs;
			try {
				outputs = run(this, chunk, flush);
			} catch (error) {
				this.destroy(error);
				callback(error);
				return;
			}
			this._pushAll(Buffer.concat(outputs), 0, callback);
		});
	},
	_pushAll(output, from, callback) {
		if (this.destroyed) {
			callback();
			return;
		}
		// In parts as large as the rest of the buffer Node.js would fill.
		const size = Math.min(
			this._chunkSize - this._outOffset,
			output.length - from
		);
		const end = from + size;
		if (size > 0) this.push(output.subarray(from, end));
		this._outOffset = (this._outOffset + size) % this._chunkSize;
		if (end < output.length) {
			setImmediate(() => {
				this._pushAll(output, end, callback);
			});
			return;
		}
		if (this._hasGarbage) this.push(null);
		callback();
	},
	_processChunk(chunk, flush, callback) {
		if (typeof callback === "function") {
			this._give(chunk, flush, callback);
			return undefined;
		}
		return Buffer.concat(run(this, bytesOf(chunk), flush));
	},
	flush(kind, callback) {
		const told = typeof kind === "function" ? kind : callback;
		const flag =
			typeof kind === "function" || kind === undefined
				? this._defaultFullFlushFlag
				: kind;
		if (this.writableFinished) {
			if (told) nextTick(told);
		} else if (this.writableEnded) {
			if (told) this.once("end", told);
		} else {
			const empty = Buffer.alloc(0);
			empty[FLUSH] = flag;
			this.write(empty, "", told);
		}
	},
	params(level, strategy, callback) {
		inRange(level, "level", -1, 9);
		inRange(strategy, "strategy", 0, 4);
		if (this._level === level && this._strategy === strategy) {
			nextTick(callback);
			return;
		}
		this.flush(2, (error) => {
			if (!error && this._handle) {
				this._handle.change(level, strategy);
				this._level = level;
				this._strategy = strategy;
			}
			if (callback) callback(error);
		});
	},
	reset() {
		this._handle.reset();
		this._isWhole = false;
	},
	close(callback) {
		if (callback) finished(this, callback);
		this.destroy();
	},
	_destroy(error, callback) {
		this._handle = null;
		callback(error);
	}
};
for (const name of Object.keys(zlibMethods)) {
	Zlib.prototype[name] = zlibMethods[name];
}
Object.defineProperty(Zlib.prototype, "_closed", {
	get() {
		return !this._handle;
	},
	configurable: true,
	enumerable: true
});

const zlib = {
	crc32(/** @type {unknown} */ data, /** @type {number=} */ value = 0) {
		const bytes = bytesOf(data);
		return crc32(value, bytes, 0, bytes.length);
	},
	constants,
	codes
};
for (const [name, method, mode] of [
	["Deflate", "deflate", 1],
	["Inflate", "inflate", 2],
	["Gzip", "gzip", 3],
	["Gunzip", "gunzip", 4],
	["DeflateRaw", "deflateRaw", 5],
	["InflateRaw", "inflateRaw", 6],
	["Unzip", "unzip", 7]
]) {
	const Class = function (/** @type {object=} */ options) {
		if (!(this instanceof Class)) return new Class(options);
		Reflect.apply(Zlib, this, [options, mode]);
		return undefined;
	};
	Object.defineProperty(Class, "name", { value: name });
	Object.setPrototypeOf(Class.prototype, Zlib.prototype);
	Object.setPrototypeOf(Class, Zlib);
	zlib[name] = Class;
	zlib[`create${name}`] = (/** @type {object=} */ options) =>
		new Class(options);
	zlib[`${method}Sync`] = (
		/** @type {unknown} */ data,
		/** @type {object=} */ options
	) => {
		const stream = new Class(options);
		const outputs = run(stream, bytesOf(data), stream._finishFlushFlag);
		const buffer =
			outputs.length === 1
				? Buffer.from(outputs[0].buffer)
				: Buffer.concat(outputs);
		if (buffer.length > stream._maxOutputLength) {
			throw tooLarge(stream._maxOutputLength);
		}
		stream._handle = null;
		return stream._info ? { buffer, engine: stream } : buffer;
	};
	zlib[method] = (
		/** @type {unknown} */ data,
		/** @type {object | Function} */ given,
		/** @type {Function=} */ last
	) => {
		const callback = typeof given === "function" ? given : last;
		const stream = new Class(typeof given === "function" ? {} : given);
		checkFunction(callback, "callback");
		const bytes = bytesOf(data);
		/** @type {Buffer[]} */
		const parts = [];
		let length = 0;
		stream.on("data", (part) => {
			parts.push(part);
			length += part.length;
			if (length > stream._maxOutputLength) {
				stream.close();
				stream.removeAllListeners("end");
				callback(tooLarge(stream._maxOutputLength));
			}
		});
		stream.on("error", (error) => {
			stream.removeAllListeners("end");
			callback(error);
		});
		stream.on("end", () => {
			const buffer = Buffer.concat(parts);
			stream.close();
			callback(null, stream._info ? { buffer, engine: stream } : buffer);
		});
		stream.end(bytes);
	};
}

for (const [name, method] of [
	["Brotli", "brotli"],
	["Zstd", "zstd"]
]) {
	for (const what of ["Compress", "Decompress"]) {
		for (const own of [
			`${name}${what}`,
			`create${name}${what}`,
			`${method}${what}`,
			`${method}${what}Sync`
		]) {
			zlib[own] = function () {
				throw notSupported(`zlib.${own}`);
			};
		}
	}
}
for (const key of Object.keys(constants)) {
	if (!key.startsWith("Z_")) continue;
	Object.defineProperty(zlib, key, { value: constants[key] });
}

module.exports = zlib;
