/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `fs.ReadStream` and `fs.WriteStream`.
 */

const { Buffer } = require("./buffer");
const { checkFunction, outOfRange, wrongType } = require("./errors");
const fs = require("./fs");
const { nextTick } = require("./process");
const { Readable } = require("./stream-readable");
const {
	destroyedBefore,
	errorOrDestroy,
	finished
} = require("./stream-states");
const { Writable } = require("./stream-writable");

const FILES = Symbol("kFs");
const IS_BUSY = Symbol("kIsPerformingIO");
const IS_DONE = Symbol("kIoDone");

/**
 * What packages that replace `open` compare with, to know that nobody has yet.
 * @returns {void}
 */
const open = () => {};

/**
 * @param {unknown} value an option
 * @param {string} name its name
 * @returns {void}
 */
const checkPlace = (value, name) => {
	if (typeof value !== "number") throw wrongType(name, "number", value);
	if (!Number.isInteger(value)) throw outOfRange(name, "an integer", value);
	if (value < 0 || value > Number.MAX_SAFE_INTEGER) {
		throw outOfRange(name, `>= 0 && <= ${Number.MAX_SAFE_INTEGER}`, value);
	}
};

/**
 * What the two kinds take alike.
 * @param {object} stream a new stream
 * @param {unknown} path the file
 * @param {object} options the stream's options
 * @param {string} flags how the file is opened, by default
 * @returns {void}
 */
const prepare = (stream, path, options, flags) => {
	stream[FILES] = options.fs || fs;
	if (options.fd === undefined || options.fd === null) {
		stream.fd = null;
		stream.path =
			path !== null && typeof path === "object" && path.protocol
				? require("./url").fileURLToPath(path)
				: path;
		stream.flags = options.flags === undefined ? flags : options.flags;
		stream.mode = options.mode === undefined ? 0o666 : options.mode;
		if (typeof stream.path !== "string" && !Buffer.isBuffer(stream.path)) {
			throw wrongType("path", ["string", "Buffer", "URL"], path);
		}
	} else if (typeof options.fd === "object") {
		// The handle of `fs.promises.open`, which closes itself.
		const handle = options.fd;
		stream.fd = handle.fd;
		stream[FILES] = {
			...fs,
			close: (_descriptor, callback) => {
				handle.close().then(() => callback(null), callback);
			}
		};
	} else {
		stream.fd = options.fd;
	}
	options.autoDestroy =
		options.autoClose === undefined ? true : options.autoClose;
	stream.start = options.start;
	stream.pos = undefined;
	stream[IS_BUSY] = false;
	if (stream.start !== undefined) {
		checkPlace(stream.start, "start");
		stream.pos = stream.start;
	}
};

const optionsOf = (/** @type {unknown} */ options) =>
	typeof options === "string" ? { encoding: options } : { ...options };

const shared = {
	open,
	_construct(callback) {
		if (typeof this.fd === "number") {
			callback();
			return;
		}
		if (this.open !== open) {
			// One that someone replaced says by its events how that went.
			const { emit } = this;
			this.emit = function (...args) {
				if (args[0] === "open") {
					this.emit = emit;
					callback();
					Reflect.apply(emit, this, args);
				} else if (args[0] === "error") {
					this.emit = emit;
					callback(args[1]);
				} else {
					Reflect.apply(emit, this, args);
				}
			};
			this.open();
			return;
		}
		this[FILES].open(
			this.path.toString(),
			this.flags,
			this.mode,
			(error, descriptor) => {
				if (error) {
					callback(error);
					return;
				}
				this.fd = descriptor;
				callback();
				this.emit("open", descriptor);
				this.emit("ready");
			}
		);
	},
	_destroy(error, callback) {
		const close = (/** @type {Error | undefined} */ failure) => {
			const descriptor = this.fd;
			if (descriptor === null || descriptor === undefined) {
				callback(error || failure);
				return;
			}
			this.fd = null;
			this[FILES].close(descriptor, (problem) => {
				callback(problem || error || failure);
			});
		};
		if (this[IS_BUSY]) this.once(IS_DONE, close);
		else close();
	}
};

/**
 * @param {Function} Class one of the two classes
 * @param {Function} Parent the stream it is
 * @param {string} state where that keeps what it knows
 * @returns {void}
 */
const define = (Class, Parent, state) => {
	Object.setPrototypeOf(Class.prototype, Parent.prototype);
	Object.setPrototypeOf(Class, Parent);
	Object.assign(Class.prototype, shared);
	Object.defineProperties(Class.prototype, {
		autoClose: {
			get() {
				return this[state].autoDestroy;
			},
			set(value) {
				this[state].autoDestroy = value;
			},
			configurable: true
		},
		pending: {
			get() {
				return this.fd === null;
			},
			configurable: true
		}
	});
};

/**
 * @this {ReadStream}
 * @param {unknown} path the file
 * @param {unknown=} given its options, or an encoding
 * @returns {ReadStream | undefined} a stream, when it is called without `new`
 */
function ReadStream(path, given) {
	if (!(this instanceof ReadStream)) return new ReadStream(path, given);
	const options = optionsOf(given);
	if (options.highWaterMark === undefined) options.highWaterMark = 64 * 1024;
	prepare(this, path, options, "r");
	this.end = options.end === undefined ? Infinity : options.end;
	this.bytesRead = 0;
	if (this.end !== Infinity) {
		checkPlace(this.end, "end");
		if (this.start !== undefined && this.start > this.end) {
			throw outOfRange("start", `<= "end" (here: ${this.end})`, this.start);
		}
	}
	Reflect.apply(Readable, this, [options]);
}
define(ReadStream, Readable, "_readableState");

ReadStream.prototype._read = function (size) {
	const count = Math.min(
		this.end - (this.pos === undefined ? this.bytesRead : this.pos) + 1,
		size
	);
	if (count <= 0) {
		this.push(null);
		return;
	}
	this[IS_BUSY] = true;
	this[FILES].read(
		this.fd,
		Buffer.alloc(count),
		0,
		count,
		this.pos === undefined ? null : this.pos,
		(error, length, buffer) => {
			this[IS_BUSY] = false;
			if (this.destroyed) {
				this.emit(IS_DONE, error);
				return;
			}
			if (error) {
				errorOrDestroy(this, error);
				return;
			}
			if (length === 0) {
				this.push(null);
				return;
			}
			if (this.pos !== undefined) this.pos += length;
			this.bytesRead += length;
			this.push(
				length === buffer.length
					? buffer
					: Buffer.from(buffer.subarray(0, length))
			);
		}
	);
};
ReadStream.prototype.close = function (callback) {
	if (typeof callback === "function") finished(this, callback);
	this.destroy();
};

/**
 * @this {WriteStream}
 * @param {unknown} path the file
 * @param {unknown=} given its options, or an encoding
 * @returns {WriteStream | undefined} a stream, when it is called without `new`
 */
function WriteStream(path, given) {
	if (!(this instanceof WriteStream)) return new WriteStream(path, given);
	const options = optionsOf(given);
	options.decodeStrings = true;
	prepare(this, path, options, "w");
	checkFunction(this[FILES].write, "options.fs.write");
	this.flush = options.flush === undefined ? false : options.flush;
	this.bytesWritten = 0;
	Reflect.apply(Writable, this, [options]);
	if (options.encoding) this.setDefaultEncoding(options.encoding);
}
define(WriteStream, Writable, "_writableState");

WriteStream.prototype._write = function (data, _encoding, callback) {
	let at = 0;
	const position = this.pos;
	if (position !== undefined) this.pos += data.length;
	const finish = (/** @type {Error | undefined} */ error) => {
		this[IS_BUSY] = false;
		callback(error);
		if (this.destroyed) this.emit(IS_DONE, error);
	};
	const writeRest = () => {
		this[FILES].write(
			this.fd,
			data,
			at,
			data.length - at,
			position === undefined ? null : position + at,
			(error, count) => {
				if (this.destroyed || error) {
					finish(error || destroyedBefore("write"));
					return;
				}
				this.bytesWritten += count;
				at += count;
				if (at < data.length) writeRest();
				else finish();
			}
		);
	};
	this[IS_BUSY] = true;
	writeRest();
};
WriteStream.prototype._writev = function (chunks, callback) {
	this._write(
		Buffer.concat(chunks.map(({ chunk }) => chunk)),
		"buffer",
		callback
	);
};
WriteStream.prototype._final = function (callback) {
	if (this.flush) this[FILES].fsync(this.fd, callback);
	else callback();
};
WriteStream.prototype.close = function (callback) {
	if (callback) {
		if (this.closed) {
			nextTick(callback);
			return;
		}
		this.on("close", callback);
	}
	if (!this.autoClose) {
		this.on("finish", () => {
			this.destroy();
		});
	}
	this.end();
};
WriteStream.prototype.destroySoon = WriteStream.prototype.end;

module.exports = { ReadStream, WriteStream };
