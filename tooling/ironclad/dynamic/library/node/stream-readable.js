/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore undestroy unpiped

/**
 * `stream.Readable`: a stream that is read from.
 */

const { Buffer } = require("./buffer");
const { abortError, makeError, outOfRange, wrongType } = require("./errors");
const { captureRejectionSymbol } = require("./events");
const process = require("./process");
const { nextTick } = require("./process");
const {
	Stream,
	addAbortSignal,
	bothErrors,
	construct,
	destroy,
	destroyAny,
	errorOrDestroy,
	finished,
	highWaterMark,
	notImplemented,
	nothing,
	nullValue,
	prependListener,
	undestroy,
	unknownEncoding,
	wrongChunk
} = require("./stream-states");
const { StringDecoder } = require("./string_decoder");

const MOST = 0x40000000;

/**
 * What a stream knows of the side that is read.
 */
class ReadableState {
	/**
	 * @param {object | undefined} options the stream's options
	 * @param {object} _stream the stream
	 * @param {boolean} isDuplex whether it has two sides
	 */
	constructor(options, _stream, isDuplex) {
		const given = options || {};
		this.objectMode =
			!!given.objectMode || (isDuplex && !!given.readableObjectMode);
		this.highWaterMark = highWaterMark(
			options,
			isDuplex,
			"readableHighWaterMark",
			this.objectMode
		);
		// What was read ahead: its first is at `bufferIndex`.
		/** @type {unknown[]} */
		this.buffer = [];
		this.bufferIndex = 0;
		this.length = 0;
		/** @type {object[]} */
		this.pipes = [];
		// `null` until it is known whether it flows.
		/** @type {boolean | null} */
		this.flowing = null;
		/** @type {boolean | null} */
		this.paused = null;
		this.readable = undefined;
		this.ended = false;
		this.endEmitted = false;
		this.reading = false;
		this.constructed = true;
		this.sync = true;
		this.needReadable = false;
		this.emittedReadable = false;
		this.readableListening = false;
		this.dataListening = false;
		this.resumeScheduled = false;
		this.errorEmitted = false;
		this.emitClose = given.emitClose !== false;
		this.autoDestroy = given.autoDestroy !== false;
		this.destroyed = false;
		this.errored = null;
		this.closed = false;
		this.closeEmitted = false;
		const { defaultEncoding } = given;
		if (defaultEncoding && !Buffer.isEncoding(defaultEncoding)) {
			throw unknownEncoding(defaultEncoding);
		}
		this.defaultEncoding = defaultEncoding || "utf8";
		// The one written to that is full, or a set of them once there are more.
		/** @type {object | Set<object> | null} */
		this.awaitDrainWriters = null;
		this.multiAwaitDrain = false;
		this.readingMore = false;
		this.dataEmitted = false;
		this.decoder = given.encoding ? new StringDecoder(given.encoding) : null;
		this.encoding = given.encoding || null;
	}

	get pipesCount() {
		return this.pipes.length;
	}
}

/**
 * @this {Readable}
 * @param {object=} options its options
 * @returns {Readable | undefined} a stream, when it is called without `new`
 */
function Readable(options) {
	if (!(this instanceof Readable)) return new Readable(options);
	this._readableState = new ReadableState(options, this, false);
	takeReadable(this, options);
	Reflect.apply(Stream, this, [options]);
	if (options && options.signal) addAbortSignal(options.signal, this);
	construct(this, () => {
		goOnReading(this);
	});
}
Object.setPrototypeOf(Readable.prototype, Stream.prototype);
Object.setPrototypeOf(Readable, Stream);

/**
 * @param {object} stream a new stream
 * @param {object | undefined} options its options, whose functions become its methods
 * @returns {void}
 */
const takeReadable = (stream, options) => {
	if (!options) return;
	for (const name of ["read", "destroy", "construct"]) {
		if (typeof options[name] === "function") stream[`_${name}`] = options[name];
	}
};

/**
 * Goes on once `_construct` ran.
 * @param {object} stream a stream
 * @returns {void}
 */
const goOnReading = (stream) => {
	const state = stream._readableState;
	if (state.needReadable) readMore(stream, state);
};

// What comes in

const hasRoom = (/** @type {ReadableState} */ state) =>
	!state.ended && (state.length < state.highWaterMark || state.length === 0);

const drained = (/** @type {ReadableState} */ state) => {
	if (state.multiAwaitDrain) state.awaitDrainWriters.clear();
	else state.awaitDrainWriters = null;
};

/**
 * Reads ahead in the next tick, until the buffer is full.
 * @param {object} stream a stream
 * @param {ReadableState} state its state
 * @returns {void}
 */
const readMore = (stream, state) => {
	if (state.readingMore || state.reading || !state.constructed) return;
	state.readingMore = true;
	nextTick(() => {
		while (
			!state.reading &&
			!state.ended &&
			(state.length < state.highWaterMark ||
				(state.flowing && state.length === 0))
		) {
			const { length } = state;
			stream.read(0);
			if (length === state.length) break;
		}
		state.readingMore = false;
	});
};

const flow = (/** @type {object} */ stream) => {
	const state = stream._readableState;
	while (state.flowing && stream.read() !== null);
};

const emitReadableNow = (/** @type {object} */ stream) => {
	const state = stream._readableState;
	if (!state.destroyed && !state.errored && (state.length > 0 || state.ended)) {
		stream.emit("readable");
		state.emittedReadable = false;
	}
	if (!state.flowing && !state.ended && state.length <= state.highWaterMark) {
		state.needReadable = true;
	}
	flow(stream);
};

const emitReadable = (/** @type {object} */ stream) => {
	const state = stream._readableState;
	state.needReadable = false;
	if (state.emittedReadable) return;
	state.emittedReadable = true;
	nextTick(emitReadableNow, stream);
};

/**
 * @param {object} stream a stream
 * @param {ReadableState} state its state
 * @returns {void}
 */
const endInput = (stream, state) => {
	if (state.ended) return;
	const rest = state.decoder === null ? "" : state.decoder.end();
	if (rest && rest.length > 0) {
		state.buffer.push(rest);
		state.length += state.objectMode ? 1 : rest.length;
	}
	state.ended = true;
	if (state.sync) {
		emitReadable(stream);
	} else {
		state.needReadable = false;
		state.emittedReadable = true;
		emitReadableNow(stream);
	}
};

/**
 * @param {object} stream a stream
 * @param {ReadableState} state its state
 * @param {unknown} chunk what was read
 * @param {boolean} isFirst whether it goes before the rest
 * @returns {boolean} whether there is room for more
 */
const addChunk = (stream, state, chunk, isFirst) => {
	if (
		state.flowing &&
		!state.sync &&
		state.dataListening &&
		state.length === 0
	) {
		drained(state);
		state.dataEmitted = true;
		stream.emit("data", chunk);
	} else {
		state.length += state.objectMode ? 1 : chunk.length;
		if (!isFirst) state.buffer.push(chunk);
		else if (state.bufferIndex > 0) state.buffer[--state.bufferIndex] = chunk;
		else state.buffer.unshift(chunk);
		if (state.needReadable) emitReadable(stream);
	}
	readMore(stream, state);
	return hasRoom(state);
};

const asBuffer = (/** @type {ArrayBufferView} */ view) =>
	Buffer.isBuffer(view)
		? view
		: Buffer.from(view.buffer, view.byteOffset, view.byteLength);

/**
 * What `push` and `unshift` do.
 * @param {object} stream a stream
 * @param {unknown} given what was read, `null` at the end
 * @param {string | undefined} asked its encoding, when it is a text
 * @param {boolean} isFirst whether it goes before the rest
 * @returns {boolean} whether there is room for more
 */
const takeChunk = (stream, given, asked, isFirst) => {
	const state = stream._readableState;
	let chunk = given;
	let encoding = asked;
	if (chunk === null) {
		state.reading = false;
		endInput(stream, state);
		return false;
	}
	if (!state.objectMode) {
		if (typeof chunk === "string") {
			encoding = encoding || state.defaultEncoding;
			if (state.encoding !== encoding) {
				chunk = Buffer.from(chunk, encoding);
				if (isFirst && state.encoding) chunk = chunk.toString(state.encoding);
				encoding = "";
			}
		} else if (ArrayBuffer.isView(chunk)) {
			chunk = asBuffer(chunk);
			encoding = "";
		} else if (chunk !== undefined) {
			errorOrDestroy(stream, wrongChunk(chunk));
			return false;
		}
		if (!chunk || chunk.length === 0) {
			if (!isFirst) {
				state.reading = false;
				readMore(stream, state);
			}
			return hasRoom(state);
		}
	}
	if (isFirst ? state.endEmitted : state.ended) {
		errorOrDestroy(
			stream,
			isFirst
				? makeError(
						Error,
						"ERR_STREAM_UNSHIFT_AFTER_END_EVENT",
						"stream.unshift() after end event"
					)
				: makeError(
						Error,
						"ERR_STREAM_PUSH_AFTER_EOF",
						"stream.push() after EOF"
					)
		);
		return false;
	}
	if (state.destroyed || state.errored) return false;
	if (isFirst) return addChunk(stream, state, chunk, true);
	state.reading = false;
	if (state.decoder !== null && !encoding) {
		chunk = state.decoder.write(chunk);
		if (!state.objectMode && chunk.length === 0) {
			readMore(stream, state);
			return hasRoom(state);
		}
	}
	return addChunk(stream, state, chunk, false);
};

// What goes out

/**
 * @param {number} wanted how much `read` was asked for, `NaN` for all there is
 * @param {ReadableState} state a stream's state
 * @returns {number} how much it gives
 */
const countToRead = (wanted, state) => {
	if (wanted <= 0 || (state.length === 0 && state.ended)) return 0;
	if (state.objectMode) return 1;
	if (Number.isNaN(wanted)) {
		return state.flowing && state.length > 0
			? state.buffer[state.bufferIndex].length
			: state.length;
	}
	if (wanted <= state.length) return wanted;
	return state.ended ? state.length : 0;
};

/**
 * @param {ReadableState} state a stream's state
 * @param {number} count how much is taken of what it buffers
 * @returns {unknown} that
 */
const takeBuffered = (state, count) => {
	if (state.length === 0) return null;
	const { buffer } = state;
	let index = state.bufferIndex;
	let result = buffer[index];
	if (state.objectMode || result.length === count) {
		buffer[index++] = null;
	} else if (count < result.length) {
		buffer[index] = result.slice(count);
		result = result.slice(0, count);
	} else {
		/** @type {(string | Buffer)[]} */
		const parts = [];
		let rest = count;
		while (rest > 0 && index < buffer.length) {
			const part = buffer[index];
			if (part.length <= rest) {
				parts.push(part);
				buffer[index++] = null;
			} else {
				parts.push(part.slice(0, rest));
				buffer[index] = part.slice(rest);
			}
			rest -= part.length;
		}
		result =
			state.decoder === null ? Buffer.concat(parts, count) : parts.join("");
	}
	if (index === buffer.length) {
		buffer.length = 0;
		state.bufferIndex = 0;
	} else if (index > 1024) {
		buffer.splice(0, index);
		state.bufferIndex = 0;
	} else {
		state.bufferIndex = index;
	}
	return result;
};

/**
 * Tells `end` in the next tick, once all of it was read.
 * @param {object} stream a stream
 * @returns {void}
 */
const endReadable = (stream) => {
	const state = stream._readableState;
	if (state.endEmitted) return;
	state.ended = true;
	nextTick(() => {
		if (
			state.errored ||
			state.closeEmitted ||
			state.endEmitted ||
			state.length > 0
		) {
			return;
		}
		state.endEmitted = true;
		stream.emit("end");
		if (stream.writable && stream.allowHalfOpen === false) {
			nextTick(() => {
				if (stream.writable && !stream.writableEnded && !stream.destroyed) {
					stream.end();
				}
			});
		} else if (state.autoDestroy) {
			const writes = stream._writableState;
			if (
				!writes ||
				(writes.autoDestroy && (writes.finished || writes.writable === false))
			) {
				stream.destroy();
			}
		}
	});
};

/**
 * @param {object} stream a stream
 * @param {object=} options whether it is destroyed once nothing iterates it any more
 * @returns {AsyncGenerator<unknown>} what is read from it
 */
const iterate = async function* (stream, options) {
	let callback = nothing;
	const next = function (/** @type {(value?: unknown) => void} */ resolve) {
		if (this === stream) {
			callback();
			callback = nothing;
		} else {
			callback = resolve;
		}
	};
	stream.on("readable", next);
	/** @type {Error | null | undefined} */
	let error;
	const cleanUp = finished(stream, { writable: false }, (failure) => {
		error = failure ? bothErrors(error, failure) : null;
		callback();
		callback = nothing;
	});
	try {
		for (;;) {
			const chunk = stream.destroyed ? null : stream.read();
			if (chunk !== null) yield chunk;
			else if (error) throw error;
			else if (error === null) return;
			else await new Promise(next);
		}
	} catch (err) {
		error = bothErrors(error, err);
		throw error;
	} finally {
		if (
			(error || !options || options.destroyOnReturn !== false) &&
			(error === undefined || stream._readableState.autoDestroy)
		) {
			destroyAny(stream, null);
		} else {
			stream.off("readable", next);
			cleanUp();
		}
	}
};

const iteratorOf = (
	/** @type {object} */ stream,
	/** @type {object=} */ options
) => {
	const own =
		typeof stream.read === "function"
			? stream
			: Readable.wrap(stream, { objectMode: true });
	const iterator = iterate(own, options);
	iterator.stream = own;
	return iterator;
};

/**
 * After a listener of `readable` came or went.
 * @param {object} stream a stream
 * @returns {void}
 */
const updateListening = (stream) => {
	const state = stream._readableState;
	state.readableListening = stream.listenerCount("readable") > 0;
	if (state.resumeScheduled && state.paused === false) {
		state.flowing = true;
	} else if (state.dataListening) {
		stream.resume();
	} else if (!state.readableListening) {
		state.flowing = null;
	}
};

const methods = {
	destroy,
	_undestroy: undestroy,
	_destroy(error, callback) {
		callback(error);
	},
	[captureRejectionSymbol](error) {
		this.destroy(error);
	},
	async [Symbol.asyncDispose]() {
		let own;
		if (!this.destroyed) {
			own = this.readableEnded ? null : abortError();
			this.destroy(own);
		}
		await new Promise((resolve, reject) => {
			finished(this, (error) => {
				if (error && error !== own) reject(error);
				else resolve(null);
			});
		});
	},
	push(chunk, encoding) {
		return takeChunk(this, chunk, encoding, false);
	},
	unshift(chunk, encoding) {
		return takeChunk(this, chunk, encoding, true);
	},
	isPaused() {
		const { flowing, paused } = this._readableState;
		return paused === true || flowing === false;
	},
	setEncoding(encoding) {
		const state = this._readableState;
		const decoder = new StringDecoder(encoding);
		let content = "";
		const { buffer, bufferIndex } = state;
		for (let i = bufferIndex; i < buffer.length; i++) {
			content += decoder.write(buffer[i]);
		}
		state.decoder = decoder;
		state.encoding = decoder.encoding;
		state.buffer = content === "" ? [] : [content];
		state.bufferIndex = 0;
		state.length = content.length;
		return this;
	},
	read(size) {
		const asked =
			size === undefined
				? Number.NaN
				: Number.isInteger(size)
					? size
					: Number.parseInt(size, 10);
		const state = this._readableState;
		if (asked > state.highWaterMark) {
			if (asked > MOST) throw outOfRange("size", "<= 1GiB", asked);
			state.highWaterMark = 2 ** Math.ceil(Math.log2(asked));
		}
		if (asked !== 0) state.emittedReadable = false;
		if (
			asked === 0 &&
			state.needReadable &&
			((state.highWaterMark === 0
				? state.length > 0
				: state.length >= state.highWaterMark) ||
				state.ended)
		) {
			if (state.length === 0 && state.ended) endReadable(this);
			else emitReadable(this);
			return null;
		}
		let count = countToRead(asked, state);
		if (count === 0 && state.ended) {
			if (state.length === 0) endReadable(this);
			return null;
		}
		if (
			(state.needReadable ||
				state.length === 0 ||
				state.length - count < state.highWaterMark) &&
			!state.reading &&
			!state.ended &&
			!state.destroyed &&
			!state.errored &&
			state.constructed
		) {
			state.reading = true;
			state.sync = true;
			if (state.length === 0) state.needReadable = true;
			try {
				this._read(state.highWaterMark);
			} catch (error) {
				errorOrDestroy(this, error);
			}
			state.sync = false;
			// It may have given something at once.
			if (!state.reading) count = countToRead(asked, state);
		}
		const result = count > 0 ? takeBuffered(state, count) : null;
		if (result === null) {
			if (state.length <= state.highWaterMark) state.needReadable = true;
			count = 0;
		} else {
			state.length -= count;
			drained(state);
		}
		if (state.length === 0) {
			if (!state.ended) state.needReadable = true;
			if (asked !== count && state.ended) endReadable(this);
		}
		if (result !== null && !state.errorEmitted && !state.closeEmitted) {
			state.dataEmitted = true;
			this.emit("data", result);
		}
		return result;
	},
	_read() {
		throw notImplemented("_read()");
	},
	pipe(target, options) {
		const state = this._readableState;
		if (state.pipes.length === 1 && !state.multiAwaitDrain) {
			state.multiAwaitDrain = true;
			state.awaitDrainWriters = new Set(
				state.awaitDrainWriters ? [state.awaitDrainWriters] : []
			);
		}
		state.pipes.push(target);
		const unpipe = () => {
			this.unpipe(target);
		};
		const end = () => {
			target.end();
		};
		const isEnded =
			(!options || options.end !== false) &&
			target !== process.stdout &&
			target !== process.stderr;
		const onEnd = isEnded ? end : unpipe;
		if (state.endEmitted) nextTick(onEnd);
		else this.once("end", onEnd);
		/** @type {(() => void) | undefined} */
		let onDrain;
		let isGone = false;
		const pause = () => {
			if (!isGone) {
				if (state.pipes.length === 1 && state.pipes[0] === target) {
					state.awaitDrainWriters = target;
					state.multiAwaitDrain = false;
				} else if (state.pipes.length > 1 && state.pipes.includes(target)) {
					state.awaitDrainWriters.add(target);
				}
				this.pause();
			}
			if (onDrain) return;
			onDrain = () => {
				if (state.awaitDrainWriters === target) {
					state.awaitDrainWriters = null;
				} else if (state.multiAwaitDrain) {
					state.awaitDrainWriters.delete(target);
				}
				if (
					(!state.awaitDrainWriters || state.awaitDrainWriters.size === 0) &&
					state.dataListening
				) {
					this.resume();
				}
			};
			target.on("drain", onDrain);
		};
		const onData = (/** @type {unknown} */ chunk) => {
			if (target.write(chunk) === false) pause();
		};
		const onError = (/** @type {Error} */ error) => {
			unpipe();
			target.removeListener("error", onError);
			if (target.listenerCount("error") > 0) return;
			const own = target._writableState || target._readableState;
			if (own && !own.errorEmitted) errorOrDestroy(target, error);
			else target.emit("error", error);
		};
		const onClose = () => {
			target.removeListener("finish", onFinish);
			unpipe();
		};
		const onFinish = () => {
			target.removeListener("close", onClose);
			unpipe();
		};
		const onUnpipe = (
			/** @type {object} */ source,
			/** @type {{ hasUnpiped: boolean } | undefined} */ info
		) => {
			if (source !== this || !info || info.hasUnpiped) return;
			info.hasUnpiped = true;
			target.removeListener("close", onClose);
			target.removeListener("finish", onFinish);
			if (onDrain) target.removeListener("drain", onDrain);
			target.removeListener("error", onError);
			target.removeListener("unpipe", onUnpipe);
			this.removeListener("end", onEnd);
			this.removeListener("data", onData);
			isGone = true;
			if (
				onDrain &&
				state.awaitDrainWriters &&
				(!target._writableState || target._writableState.needDrain)
			) {
				onDrain();
			}
		};
		target.on("unpipe", onUnpipe);
		this.on("data", onData);
		prependListener(target, "error", onError);
		target.once("close", onClose);
		target.once("finish", onFinish);
		target.emit("pipe", this);
		if (target.writableNeedDrain === true) pause();
		else if (!state.flowing) this.resume();
		return target;
	},
	unpipe(target) {
		const state = this._readableState;
		if (state.pipes.length === 0) return this;
		if (!target) {
			const { pipes } = state;
			state.pipes = [];
			this.pause();
			for (const item of pipes) {
				item.emit("unpipe", this, { hasUnpiped: false });
			}
			return this;
		}
		const at = state.pipes.indexOf(target);
		if (at === -1) return this;
		state.pipes.splice(at, 1);
		if (state.pipes.length === 0) this.pause();
		target.emit("unpipe", this, { hasUnpiped: false });
		return this;
	},
	on(event, listener) {
		const result = Reflect.apply(Stream.prototype.on, this, [event, listener]);
		const state = this._readableState;
		if (event === "data") {
			state.dataListening = true;
			if (this.listenerCount("readable") > 0) state.readableListening = true;
			if (state.flowing !== false) this.resume();
		} else if (
			event === "readable" &&
			!state.endEmitted &&
			!state.readableListening
		) {
			state.readableListening = true;
			state.needReadable = true;
			state.flowing = false;
			state.emittedReadable = false;
			if (state.length > 0) {
				emitReadable(this);
			} else if (!state.reading) {
				nextTick(() => {
					this.read(0);
				});
			}
		}
		return result;
	},
	removeListener(event, listener) {
		const result = Reflect.apply(Stream.prototype.removeListener, this, [
			event,
			listener
		]);
		if (event === "readable") {
			nextTick(updateListening, this);
		} else if (event === "data" && this.listenerCount("data") === 0) {
			this._readableState.dataListening = false;
		}
		return result;
	},
	removeAllListeners(...args) {
		const result = Reflect.apply(
			Stream.prototype.removeAllListeners,
			this,
			args
		);
		if (args[0] === "readable" || args[0] === undefined) {
			nextTick(updateListening, this);
		}
		return result;
	},
	resume() {
		const state = this._readableState;
		if (!state.flowing) {
			state.flowing = !state.readableListening;
			if (!state.resumeScheduled) {
				state.resumeScheduled = true;
				nextTick(() => {
					if (!state.reading) this.read(0);
					state.resumeScheduled = false;
					this.emit("resume");
					flow(this);
					if (state.flowing && !state.reading) this.read(0);
				});
			}
		}
		state.paused = false;
		return this;
	},
	pause() {
		const state = this._readableState;
		if (state.flowing !== false) {
			state.flowing = false;
			this.emit("pause");
		}
		state.paused = true;
		return this;
	},
	wrap(stream) {
		let isPaused = false;
		stream.on("data", (chunk) => {
			if (!this.push(chunk) && stream.pause) {
				isPaused = true;
				stream.pause();
			}
		});
		stream.on("end", () => {
			this.push(null);
		});
		stream.on("error", (error) => {
			errorOrDestroy(this, error);
		});
		for (const event of ["close", "destroy"]) {
			stream.on(event, () => {
				this.destroy();
			});
		}
		this._read = () => {
			if (!isPaused || !stream.resume) return;
			isPaused = false;
			stream.resume();
		};
		for (const name of Object.keys(stream)) {
			if (this[name] === undefined && typeof stream[name] === "function") {
				this[name] = stream[name].bind(stream);
			}
		}
		return this;
	},
	iterator(options) {
		return iteratorOf(this, options);
	},
	[Symbol.asyncIterator]() {
		return iteratorOf(this);
	}
};
for (const name of Reflect.ownKeys(methods)) {
	Readable.prototype[name] = methods[name];
}
Readable.prototype.addListener = Readable.prototype.on;
Readable.prototype.off = Readable.prototype.removeListener;

/**
 * @param {(state: ReadableState) => unknown} read reads the state
 * @param {unknown} otherwise what a stream without one gives
 * @returns {PropertyDescriptor} an accessor that does
 */
const reads = (read, otherwise) => ({
	get() {
		const state = this._readableState;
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
			if (this._readableState) this._readableState.destroyed = value;
		}
	},
	errored: reads((state) => state.errored, null),
	readable: {
		...reads(
			(state) =>
				state.readable !== false &&
				!state.destroyed &&
				!state.errorEmitted &&
				!state.endEmitted,
			false
		),
		set(value) {
			if (this._readableState) this._readableState.readable = !!value;
		}
	},
	readableAborted: reads(
		(state) =>
			state.readable !== false &&
			(state.destroyed || !!state.errored) &&
			!state.endEmitted,
		false
	),
	readableBuffer: reads((state) => state.buffer, undefined),
	readableDidRead: reads((state) => state.dataEmitted, false),
	readableEncoding: reads((state) => state.encoding, null),
	readableEnded: reads((state) => state.endEmitted, false),
	readableFlowing: {
		...reads((state) => state.flowing, null),
		set(value) {
			if (this._readableState) this._readableState.flowing = value;
		}
	},
	readableHighWaterMark: reads((state) => state.highWaterMark, undefined),
	readableLength: reads((state) => state.length, undefined),
	readableObjectMode: reads((state) => state.objectMode, false)
};
Object.defineProperties(Readable.prototype, accessors);

/**
 * `Readable.from`.
 * @param {unknown} iterable what is iterated, at once or waiting for each item
 * @param {object=} options the stream's options
 * @returns {Readable} a stream of its items
 */
const from = (iterable, options) => {
	if (typeof iterable === "string" || iterable instanceof Buffer) {
		return new Readable({
			objectMode: true,
			...options,
			read() {
				this.push(iterable);
				this.push(null);
			}
		});
	}
	const isAsync =
		!!iterable && typeof iterable[Symbol.asyncIterator] === "function";
	if (
		!isAsync &&
		(!iterable || typeof iterable[Symbol.iterator] !== "function")
	) {
		throw wrongType("iterable", "Iterable", iterable);
	}
	const iterator = isAsync
		? iterable[Symbol.asyncIterator]()
		: iterable[Symbol.iterator]();
	const readable = new Readable({
		objectMode: true,
		highWaterMark: 1,
		...options
	});
	let isReading = false;
	// Whether what a synchronous iterator gives are promises.
	let hasPromises = false;
	const isThenable = (/** @type {unknown} */ value) =>
		!!value && typeof value.then === "function";
	/**
	 * @param {unknown} value an item
	 * @returns {boolean} whether the next one is wanted
	 */
	const give = (value) => {
		if (value === null) {
			isReading = false;
			throw nullValue();
		}
		if (readable.push(value)) return true;
		isReading = false;
		return false;
	};
	const nextWaiting = async () => {
		for (;;) {
			try {
				const { value, done } = isAsync
					? await iterator.next()
					: iterator.next();
				if (done) {
					readable.push(null);
					return;
				}
				if (give(!isAsync && isThenable(value) ? await value : value)) continue;
			} catch (error) {
				readable.destroy(error);
			}
			return;
		}
	};
	const nextAtOnce = () => {
		for (;;) {
			try {
				const { value, done } = iterator.next();
				if (done) {
					readable.push(null);
					return;
				}
				if (isThenable(value)) {
					hasPromises = true;
					value.then(
						(item) => {
							try {
								if (give(item)) nextWaiting();
							} catch (error) {
								readable.destroy(error);
							}
						},
						(error) => {
							readable.destroy(error);
						}
					);
					return;
				}
				if (give(value)) continue;
			} catch (error) {
				readable.destroy(error);
			}
			return;
		}
	};
	readable._read = () => {
		if (isReading) return;
		isReading = true;
		if (isAsync || hasPromises) nextWaiting();
		else nextAtOnce();
	};
	const close = async (/** @type {Error | null} */ error) => {
		if (error && typeof iterator.throw === "function") {
			const { value, done } = await iterator.throw(error);
			await value;
			if (done) return;
		}
		if (typeof iterator.return === "function") {
			const { value } = await iterator.return();
			await value;
		}
	};
	readable._destroy = (error, callback) => {
		close(error).then(
			() => {
				nextTick(callback, error);
			},
			(err) => {
				nextTick(callback, err || error);
			}
		);
	};
	return readable;
};

Readable.ReadableState = ReadableState;
Readable._fromList = (count, state) => takeBuffered(state, count);
Readable.from = from;
Readable.wrap = (source, options) =>
	new Readable({
		objectMode:
			source.readableObjectMode === undefined
				? source.objectMode === undefined || !!source.objectMode
				: source.readableObjectMode,
		...options,
		destroy(error, callback) {
			destroyAny(source, error);
			callback(error);
		}
	}).wrap(source);

module.exports = { Readable, ReadableState, goOnReading, takeReadable };
