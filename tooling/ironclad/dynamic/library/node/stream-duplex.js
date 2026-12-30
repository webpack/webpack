/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore prefinish

/**
 * The streams of two sides: `stream.Duplex`, `Transform` and `PassThrough`.
 */

const { nextTick } = require("./process");
const {
	Readable,
	ReadableState,
	goOnReading,
	takeReadable
} = require("./stream-readable");
const {
	Stream,
	addAbortSignal,
	construct,
	highWaterMark,
	notImplemented
} = require("./stream-states");
const {
	Writable,
	WritableState,
	goOnWriting,
	takeWritable
} = require("./stream-writable");

/**
 * @this {Duplex}
 * @param {object=} options its options
 * @returns {Duplex | undefined} a stream, when it is called without `new`
 */
function Duplex(options) {
	if (!(this instanceof Duplex)) return new Duplex(options);
	const reads = new ReadableState(options, this, true);
	const writes = new WritableState(options, this, true);
	this._readableState = reads;
	this._writableState = writes;
	this.allowHalfOpen = !options || options.allowHalfOpen !== false;
	if (options && options.readable === false) {
		reads.readable = false;
		reads.ended = true;
		reads.endEmitted = true;
	}
	if (options && options.writable === false) {
		writes.writable = false;
		writes.ending = true;
		writes.ended = true;
		writes.finished = true;
	}
	takeReadable(this, options);
	takeWritable(this, options);
	Reflect.apply(Stream, this, [options]);
	if (options && options.signal) addAbortSignal(options.signal, this);
	construct(this, () => {
		goOnReading(this);
		goOnWriting(this);
	});
}
Object.setPrototypeOf(Duplex.prototype, Readable.prototype);
Object.setPrototypeOf(Duplex, Readable);
for (const name of Reflect.ownKeys(Writable.prototype)) {
	if (name in Duplex.prototype) continue;
	Object.defineProperty(
		Duplex.prototype,
		name,
		Object.getOwnPropertyDescriptor(Writable.prototype, name)
	);
}
Object.defineProperty(Duplex.prototype, "destroyed", {
	get() {
		const { _readableState: reads, _writableState: writes } = this;
		return !!reads && !!writes && reads.destroyed && writes.destroyed;
	},
	set(value) {
		if (!this._readableState || !this._writableState) return;
		this._readableState.destroyed = value;
		this._writableState.destroyed = value;
	},
	configurable: true
});

const CALLBACK = Symbol("kCallback");

/**
 * @this {Transform}
 * @param {object=} options its options
 * @returns {Transform | undefined} a stream, when it is called without `new`
 */
function Transform(options) {
	if (!(this instanceof Transform)) return new Transform(options);
	const mark = highWaterMark(options, true, "readableHighWaterMark", false);
	// Nothing read ahead: what it makes is made when it is asked for.
	Reflect.apply(Duplex, this, [
		mark === 0
			? {
					...options,
					highWaterMark: null,
					readableHighWaterMark: mark,
					writableHighWaterMark: options.writableHighWaterMark || 0
				}
			: options
	]);
	this._readableState.sync = false;
	this[CALLBACK] = null;
	if (options) {
		if (typeof options.transform === "function") {
			this._transform = options.transform;
		}
		if (typeof options.flush === "function") this._flush = options.flush;
	}
	this.on("prefinish", () => {
		// One with a `_final` of its own still has the rest to give.
		if (this._final !== final) Reflect.apply(final, this, []);
	});
}
Object.setPrototypeOf(Transform.prototype, Duplex.prototype);
Object.setPrototypeOf(Transform, Duplex);

/**
 * @this {Transform}
 * @param {((error?: Error) => void)=} callback what is told once the rest was given
 * @returns {void}
 */
const final = function (callback) {
	if (typeof this._flush !== "function" || this.destroyed) {
		this.push(null);
		if (callback) callback();
		return;
	}
	this._flush((error, data) => {
		if (error) {
			if (callback) callback(error);
			else this.destroy(error);
			return;
		}
		if (data !== undefined && data !== null) this.push(data);
		this.push(null);
		if (callback) callback();
	});
};
Transform.prototype._final = final;
Transform.prototype._transform = () => {
	throw notImplemented("_transform()");
};
Transform.prototype._write = function (chunk, encoding, callback) {
	const { _readableState: reads, _writableState: writes } = this;
	const { length } = reads;
	this._transform(chunk, encoding, (error, value) => {
		if (error) {
			callback(error);
			return;
		}
		if (value !== undefined && value !== null) this.push(value);
		if (reads.ended) {
			nextTick(callback);
		} else if (
			writes.ended ||
			length === reads.length ||
			reads.length < reads.highWaterMark
		) {
			callback();
		} else {
			this[CALLBACK] = callback;
		}
	});
};
Transform.prototype._read = function () {
	const callback = this[CALLBACK];
	if (!callback) return;
	this[CALLBACK] = null;
	callback();
};

/**
 * @this {PassThrough}
 * @param {object=} options its options
 * @returns {PassThrough | undefined} a stream, when it is called without `new`
 */
function PassThrough(options) {
	if (!(this instanceof PassThrough)) return new PassThrough(options);
	Reflect.apply(Transform, this, [options]);
}
Object.setPrototypeOf(PassThrough.prototype, Transform.prototype);
Object.setPrototypeOf(PassThrough, Transform);
PassThrough.prototype._transform = (chunk, _encoding, callback) => {
	callback(null, chunk);
};

module.exports = { Duplex, PassThrough, Transform };
