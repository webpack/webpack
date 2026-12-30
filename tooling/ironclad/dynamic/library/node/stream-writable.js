/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore undestroy writelen writecb pendingcb prefinished onwrite prefinish

/**
 * `stream.Writable`: a stream that is written to.
 */

const { Buffer } = require("./buffer");
const { abortError, makeError } = require("./errors");
const { captureRejectionSymbol } = require("./events");
const { nextTick } = require("./process");
const {
	Stream,
	addAbortSignal,
	calledTwice,
	construct,
	destroy,
	destroyedBefore,
	errorOrDestroy,
	finished,
	highWaterMark,
	notImplemented,
	nothing,
	nullValue,
	undestroy,
	unknownEncoding,
	wrongChunk
} = require("./stream-states");

/**
 * What a stream knows of the side that is written to.
 */
class WritableState {
	/**
	 * @param {object | undefined} options the stream's options
	 * @param {object} stream the stream
	 * @param {boolean} isDuplex whether it has two sides
	 */
	constructor(options, stream, isDuplex) {
		const given = options || {};
		this.objectMode =
			!!given.objectMode || (isDuplex && !!given.writableObjectMode);
		this.highWaterMark = highWaterMark(
			options,
			isDuplex,
			"writableHighWaterMark",
			this.objectMode
		);
		const { defaultEncoding } = given;
		if (defaultEncoding && !Buffer.isEncoding(defaultEncoding)) {
			throw unknownEncoding(defaultEncoding);
		}
		this.defaultEncoding = defaultEncoding || "utf8";
		this.decodeStrings = given.decodeStrings !== false;
		this.emitClose = given.emitClose !== false;
		this.autoDestroy = given.autoDestroy !== false;
		this.writable = undefined;
		this.length = 0;
		this.corked = 0;
		// What waits: its first is at `bufferedIndex`.
		/** @type {({ chunk: unknown, encoding: string, callback: Function } | null)[]} */
		this.buffered = [];
		this.bufferedIndex = 0;
		this.bufferProcessing = false;
		this.writing = false;
		this.writelen = 0;
		/** @type {Function | null} */
		this.writecb = null;
		this.sync = true;
		this.pendingcb = 0;
		this.needDrain = false;
		this.isAfterWritePending = false;
		/** @type {{ count: number, callback: Function } | null} */
		this.afterWrites = null;
		this.constructed = true;
		this.ending = false;
		this.ended = false;
		this.finalCalled = false;
		this.prefinished = false;
		this.finished = false;
		/** @type {Function[] | null} */
		this.finishCallbacks = null;
		this.destroyed = false;
		this.errored = null;
		this.errorEmitted = false;
		this.closed = false;
		this.closeEmitted = false;
		this.onwrite = (/** @type {Error | undefined} */ error) => {
			finishWrite(stream, error);
		};
	}

	getBuffer() {
		return this.buffered.slice(this.bufferedIndex);
	}

	get bufferedRequestCount() {
		return this.buffered.length - this.bufferedIndex;
	}
}

/**
 * @param {WritableState} state a stream's state
 * @param {Error | null} error why it did not finish
 * @returns {void}
 */
const tellFinished = (state, error) => {
	const callbacks = state.finishCallbacks;
	if (callbacks === null) return;
	state.finishCallbacks = null;
	for (let i = 0; i < callbacks.length; i++) callbacks[i](error);
};

const emptyBuffer = (/** @type {WritableState} */ state) => {
	state.buffered = [];
	state.bufferedIndex = 0;
};

/**
 * Tells all that waits that it will not be written.
 * @param {WritableState} state a stream's state
 * @returns {void}
 */
const failBuffer = (state) => {
	if (state.writing) return;
	const { buffered } = state;
	for (let i = state.bufferedIndex; i < buffered.length; i++) {
		const { chunk, callback } = buffered[i];
		state.length -= state.objectMode ? 1 : chunk.length;
		callback(state.errored || destroyedBefore("write"));
	}
	tellFinished(state, state.errored || destroyedBefore("end"));
	emptyBuffer(state);
};

const isReadyToFinish = (/** @type {WritableState} */ state) =>
	state.ending &&
	state.constructed &&
	!state.destroyed &&
	!state.finished &&
	!state.writing &&
	!state.errorEmitted &&
	!state.closeEmitted &&
	!state.errored &&
	state.buffered.length === 0 &&
	state.length === 0;

/**
 * @param {object} stream a stream
 * @param {WritableState} state its state
 * @returns {void}
 */
const finish = (stream, state) => {
	state.pendingcb--;
	state.finished = true;
	tellFinished(state, null);
	stream.emit("finish");
	const reads = stream._readableState;
	if (
		state.autoDestroy &&
		(!reads ||
			(reads.autoDestroy && (reads.endEmitted || reads.readable === false)))
	) {
		stream.destroy();
	}
};

/**
 * Runs `_final`, before `finish` is told.
 * @param {object} stream a stream
 * @param {WritableState} state its state
 * @returns {void}
 */
const prefinish = (stream, state) => {
	if (state.prefinished || state.finalCalled) return;
	state.finalCalled = true;
	if (typeof stream._final !== "function" || state.destroyed) {
		state.prefinished = true;
		stream.emit("prefinish");
		return;
	}
	state.sync = true;
	state.pendingcb++;
	const done = (/** @type {Error | undefined} */ error) => {
		if (state.prefinished) {
			errorOrDestroy(stream, calledTwice(error));
			return;
		}
		state.pendingcb--;
		if (error) {
			tellFinished(state, error);
			errorOrDestroy(stream, error, state.sync);
		} else if (isReadyToFinish(state)) {
			state.prefinished = true;
			stream.emit("prefinish");
			state.pendingcb++;
			nextTick(finish, stream, state);
		}
	};
	try {
		stream._final(done);
	} catch (error) {
		done(error);
	}
	state.sync = false;
};

/**
 * @param {object} stream a stream
 * @param {WritableState} state its state
 * @param {boolean=} isLater whether `finish` waits for the next tick
 * @returns {void}
 */
const finishMaybe = (stream, state, isLater = false) => {
	if (!isReadyToFinish(state)) return;
	prefinish(stream, state);
	if (state.pendingcb !== 0) return;
	if (isLater) {
		state.pendingcb++;
		nextTick(() => {
			if (isReadyToFinish(state)) finish(stream, state);
			else state.pendingcb--;
		});
	} else if (isReadyToFinish(state)) {
		state.pendingcb++;
		finish(stream, state);
	}
};

/**
 * @param {object} stream a stream
 * @param {WritableState} state its state
 * @param {number} length how much is written
 * @param {Function} callback what is told
 * @param {() => void} run calls `_write` or `_writev`
 * @returns {void}
 */
const startWrite = (stream, state, length, callback, run) => {
	state.writelen = length;
	state.writecb = callback;
	state.writing = true;
	state.sync = true;
	if (state.destroyed) state.onwrite(destroyedBefore("write"));
	else run();
	state.sync = false;
};

/**
 * Writes what waited.
 * @param {object} stream a stream
 * @param {WritableState} state its state
 * @returns {void}
 */
const clearBuffer = (stream, state) => {
	const { buffered } = state;
	const waiting = buffered.length - state.bufferedIndex;
	if (
		waiting === 0 ||
		state.destroyed ||
		state.bufferProcessing ||
		state.corked > 0 ||
		!state.constructed
	) {
		return;
	}
	let i = state.bufferedIndex;
	state.bufferProcessing = true;
	if (waiting > 1 && stream._writev) {
		state.pendingcb -= waiting - 1;
		const chunks = buffered.slice(i);
		const isSilent = chunks.every(({ callback }) => callback === nothing);
		chunks.allBuffers = chunks.every(({ encoding }) => encoding === "buffer");
		startWrite(
			stream,
			state,
			state.length,
			isSilent
				? nothing
				: (error) => {
						for (const { callback } of chunks) callback(error);
					},
			() => {
				stream._writev(chunks, state.onwrite);
			}
		);
		emptyBuffer(state);
	} else {
		do {
			const { chunk, encoding, callback } = buffered[i];
			buffered[i++] = null;
			startWrite(
				stream,
				state,
				state.objectMode ? 1 : chunk.length,
				callback,
				() => {
					stream._write(chunk, encoding, state.onwrite);
				}
			);
		} while (i < buffered.length && !state.writing);
		if (i === buffered.length) {
			emptyBuffer(state);
		} else if (i > 256) {
			buffered.splice(0, i);
			state.bufferedIndex = 0;
		} else {
			state.bufferedIndex = i;
		}
	}
	state.bufferProcessing = false;
};

/**
 * @param {object} stream a stream
 * @param {WritableState} state its state
 * @param {number} count how many writes are done
 * @param {Function} callback what each of them tells
 * @returns {void}
 */
const afterWrite = (stream, state, count, callback) => {
	state.isAfterWritePending = false;
	if (
		state.needDrain &&
		!state.ending &&
		!state.destroyed &&
		state.length === 0
	) {
		state.needDrain = false;
		stream.emit("drain");
	}
	for (let i = 0; i < count; i++) {
		state.pendingcb--;
		callback(null);
	}
	if (state.destroyed) failBuffer(state);
	if (state.ending) finishMaybe(stream, state, true);
};

/**
 * What `_write` calls once it is done.
 * @param {object} stream a stream
 * @param {Error | undefined} error what went wrong
 * @returns {void}
 */
const finishWrite = (stream, error) => {
	const state = stream._writableState;
	const { sync, writecb: callback } = state;
	if (callback === null) {
		errorOrDestroy(stream, calledTwice());
		return;
	}
	state.writecb = null;
	state.writing = false;
	state.length -= state.writelen;
	state.writelen = 0;
	if (error) {
		if (!state.errored) state.errored = error;
		const reads = stream._readableState;
		if (reads && !reads.errored) reads.errored = error;
		const fail = () => {
			state.pendingcb--;
			callback(error);
			failBuffer(state);
			errorOrDestroy(stream, error);
		};
		if (sync) nextTick(fail);
		else fail();
		return;
	}
	if (state.buffered.length > 0) clearBuffer(stream, state);
	if (!sync) {
		afterWrite(stream, state, 1, callback);
		return;
	}
	if (callback === nothing) {
		if (!state.isAfterWritePending && state.needDrain && state.length === 0) {
			state.isAfterWritePending = true;
			nextTick(afterWrite, stream, state, 1, callback);
		} else {
			state.pendingcb--;
			if (state.ending) finishMaybe(stream, state, true);
		}
	} else if (
		state.afterWrites !== null &&
		state.afterWrites.callback === callback
	) {
		state.afterWrites.count++;
	} else {
		const done = { count: 1, callback };
		state.afterWrites = done;
		state.isAfterWritePending = true;
		nextTick(() => {
			state.afterWrites = null;
			afterWrite(stream, state, done.count, callback);
		});
	}
};

/**
 * @param {object} stream a stream
 * @param {unknown} given what is written
 * @param {string | undefined} asked its encoding
 * @param {unknown} told what is called once it is written
 * @returns {boolean | Error} whether more may be written at once, or why nothing was
 */
const writeChunk = (stream, given, asked, told) => {
	const state = stream._writableState;
	const callback = typeof told === "function" ? told : nothing;
	let chunk = given;
	let encoding = asked;
	if (chunk === null) throw nullValue();
	if (!state.objectMode) {
		if (!encoding) {
			encoding = state.defaultEncoding;
		} else if (encoding !== "buffer" && !Buffer.isEncoding(encoding)) {
			throw unknownEncoding(encoding);
		}
		if (typeof chunk === "string") {
			if (state.decodeStrings) {
				chunk = Buffer.from(chunk, encoding);
				encoding = "buffer";
			}
		} else if (ArrayBuffer.isView(chunk)) {
			if (!Buffer.isBuffer(chunk)) {
				chunk = Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength);
			}
			encoding = "buffer";
		} else {
			throw wrongChunk(chunk);
		}
	}
	const error = state.ending
		? makeError(Error, "ERR_STREAM_WRITE_AFTER_END", "write after end")
		: state.destroyed
			? destroyedBefore("write")
			: null;
	if (error !== null) {
		nextTick(callback, error);
		errorOrDestroy(stream, error, true);
		return error;
	}
	state.pendingcb++;
	const length = state.objectMode ? 1 : chunk.length;
	state.length += length;
	if (
		state.writing ||
		state.errored ||
		state.corked > 0 ||
		!state.constructed
	) {
		state.buffered.push({ chunk, encoding, callback });
	} else {
		state.writelen = length;
		state.writecb = callback;
		state.writing = true;
		state.sync = true;
		stream._write(chunk, encoding, state.onwrite);
		state.sync = false;
	}
	const hasRoom = state.length < state.highWaterMark || state.length === 0;
	if (!hasRoom) state.needDrain = true;
	return hasRoom && !state.destroyed && !state.errored;
};

/**
 * @this {Writable}
 * @param {object=} options its options
 * @returns {Writable | undefined} a stream, when it is called without `new`
 */
function Writable(options) {
	if (!(this instanceof Writable)) return new Writable(options);
	this._writableState = new WritableState(options, this, false);
	takeWritable(this, options);
	Reflect.apply(Stream, this, [options]);
	if (options && options.signal) addAbortSignal(options.signal, this);
	construct(this, () => {
		goOnWriting(this);
	});
}
Object.setPrototypeOf(Writable.prototype, Stream.prototype);
Object.setPrototypeOf(Writable, Stream);

/**
 * @param {object} stream a new stream
 * @param {object | undefined} options its options, whose functions become its methods
 * @returns {void}
 */
const takeWritable = (stream, options) => {
	if (!options) return;
	for (const name of ["write", "writev", "destroy", "final", "construct"]) {
		if (typeof options[name] === "function") stream[`_${name}`] = options[name];
	}
};

/**
 * Goes on once `_construct` ran.
 * @param {object} stream a stream
 * @returns {void}
 */
const goOnWriting = (stream) => {
	const state = stream._writableState;
	if (!state.writing) clearBuffer(stream, state);
	if (state.ending) finishMaybe(stream, state);
};

const isInstance = Function.prototype[Symbol.hasInstance];
Object.defineProperty(Writable, Symbol.hasInstance, {
	value(/** @type {unknown} */ object) {
		return (
			Reflect.apply(isInstance, this, [object]) ||
			(this === Writable &&
				!!object &&
				object._writableState instanceof WritableState)
		);
	}
});

const methods = {
	pipe() {
		errorOrDestroy(
			this,
			makeError(Error, "ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable")
		);
	},
	write(chunk, encoding, callback) {
		return typeof encoding === "function"
			? writeChunk(this, chunk, undefined, encoding) === true
			: writeChunk(this, chunk, encoding, callback) === true;
	},
	cork() {
		this._writableState.corked++;
	},
	uncork() {
		const state = this._writableState;
		if (state.corked === 0) return;
		state.corked--;
		if (!state.writing) clearBuffer(this, state);
	},
	setDefaultEncoding(encoding) {
		const name =
			typeof encoding === "string" ? encoding.toLowerCase() : encoding;
		if (!Buffer.isEncoding(name)) throw unknownEncoding(name);
		this._writableState.defaultEncoding = name;
		return this;
	},
	_write(chunk, encoding, callback) {
		if (!this._writev) throw notImplemented("_write()");
		this._writev([{ chunk, encoding }], callback);
	},
	_writev: null,
	end(...args) {
		const state = this._writableState;
		const at = args.findIndex((item) => typeof item === "function");
		const callback = at === -1 ? undefined : args[at];
		const [chunk, encoding] = at === -1 ? args : args.slice(0, at);
		let error = null;
		if (chunk !== undefined && chunk !== null) {
			const result = writeChunk(this, chunk, encoding, undefined);
			if (result instanceof Error) error = result;
		}
		if (state.corked > 0) {
			state.corked = 1;
			this.uncork();
		}
		if (error === null) {
			if (!state.ending && !state.errored) {
				state.ending = true;
				finishMaybe(this, state, true);
				state.ended = true;
			} else if (state.finished) {
				error = makeError(
					Error,
					"ERR_STREAM_ALREADY_FINISHED",
					"Cannot call end after a stream was finished"
				);
			} else if (state.destroyed) {
				error = destroyedBefore("end");
			}
		}
		if (callback !== undefined) {
			if (error !== null || state.errored || state.finished) {
				nextTick(callback, error || state.errored);
			} else if (state.finishCallbacks === null) {
				state.finishCallbacks = [callback];
			} else {
				state.finishCallbacks.push(callback);
			}
		}
		return this;
	},
	destroy(error, callback) {
		const state = this._writableState;
		if (
			!state.destroyed &&
			(state.buffered.length > 0 || state.finishCallbacks !== null)
		) {
			nextTick(failBuffer, state);
		}
		return Reflect.apply(destroy, this, [error, callback]);
	},
	_undestroy: undestroy,
	_destroy(error, callback) {
		callback(error);
	},
	[captureRejectionSymbol](error) {
		this.destroy(error);
	},
	async [Symbol.asyncDispose]() {
		if (!this.destroyed) {
			this.destroy(this.writableFinished ? null : abortError());
		}
		await new Promise((resolve, reject) => {
			finished(this, (error) => {
				if (error && error.name !== "AbortError") reject(error);
				else resolve(null);
			});
		});
	}
};
for (const name of Reflect.ownKeys(methods)) {
	Writable.prototype[name] = methods[name];
}

/**
 * @param {(state: WritableState) => unknown} read reads the state
 * @param {unknown} otherwise what a stream without one gives
 * @returns {PropertyDescriptor} an accessor that does
 */
const reads = (read, otherwise) => ({
	get() {
		const state = this._writableState;
		return state ? read(state) : otherwise;
	},
	configurable: true,
	enumerable: false
});

/** @type {Record<string, PropertyDescriptor>} */
const accessors = {
	closed: reads((state) => state.closed, false),
	destroyed: {
		...reads((state) => state.destroyed, false),
		set(value) {
			if (this._writableState) this._writableState.destroyed = value;
		}
	},
	writable: {
		...reads(
			(state) =>
				state.writable !== false &&
				!state.destroyed &&
				!state.errored &&
				!state.ending &&
				!state.ended,
			false
		),
		set(value) {
			if (this._writableState) this._writableState.writable = !!value;
		}
	},
	errored: reads((state) => state.errored, null),
	writableAborted: reads(
		(state) =>
			state.writable !== false &&
			(state.destroyed || !!state.errored) &&
			!state.finished,
		false
	),
	writableBuffer: reads((state) => state.getBuffer(), undefined),
	writableCorked: reads((state) => state.corked, 0),
	writableEnded: reads((state) => state.ending, false),
	writableFinished: reads((state) => state.finished, false),
	writableHighWaterMark: reads((state) => state.highWaterMark, undefined),
	writableLength: reads((state) => state.length, undefined),
	writableNeedDrain: reads(
		(state) => !state.destroyed && !state.ending && state.needDrain,
		false
	),
	writableObjectMode: reads((state) => state.objectMode, false)
};
Object.defineProperties(Writable.prototype, accessors);
Writable.WritableState = WritableState;

module.exports = { Writable, WritableState, goOnWriting, takeWritable };
