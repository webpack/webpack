/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore undestroy prefinished pendingcb

/**
 * What the kinds of streams share: which kind a stream is, how far it is, how
 * it is destroyed, and what waits for its end.
 */

const {
	abortError,
	checkFunction,
	checkObject,
	invalidValue,
	makeError,
	wrongType
} = require("./errors");
const EventEmitter = require("./events");
const { nextTick } = require("./process");

const DESTROY = Symbol("kDestroy");
const CONSTRUCT = Symbol("kConstruct");
const IS_DESTROYED = Symbol.for("nodejs.stream.destroyed");

const nothing = () => {};

let bytesMark = 64 * 1024;
let objectsMark = 16;

/**
 * @param {boolean} isOfObjects whether a stream is one of any values
 * @returns {number} how much it buffers before it says that is enough
 */
const getDefaultHighWaterMark = (isOfObjects) =>
	isOfObjects ? objectsMark : bytesMark;

/**
 * @param {boolean} isOfObjects whether it is for streams of any values
 * @param {number} mark how much those buffer from now on
 * @returns {void}
 */
const setDefaultHighWaterMark = (isOfObjects, mark) => {
	if (isOfObjects) objectsMark = mark;
	else bytesMark = mark;
};

/**
 * @param {object | undefined} options a stream's options
 * @param {boolean} isDuplex whether it has two sides
 * @param {string} own the option of this side alone
 * @param {boolean} isOfObjects whether it is one of any values
 * @returns {number} how much this side buffers
 */
const highWaterMark = (options, isDuplex, own, isOfObjects) => {
	const both = options && options.highWaterMark;
	const mark =
		both !== undefined && both !== null
			? both
			: isDuplex && options
				? options[own]
				: undefined;
	if (mark === undefined || mark === null) {
		return getDefaultHighWaterMark(isOfObjects);
	}
	if (!Number.isInteger(mark) || mark < 0) {
		throw invalidValue(
			isDuplex ? `options.${own}` : "options.highWaterMark",
			mark
		);
	}
	return mark;
};

/**
 * @param {Error | undefined} error an error
 * @param {string} code its code
 * @param {string} message its message
 * @returns {Error} the error, or one of that code when there is none
 */
const errorOr = (error, code, message) =>
	error === undefined || error === null
		? makeError(Error, code, message)
		: error;

const calledTwice = (/** @type {Error | undefined} */ error) =>
	errorOr(error, "ERR_MULTIPLE_CALLBACK", "Callback called multiple times");
const destroyedBefore = (/** @type {string} */ what) =>
	makeError(
		Error,
		"ERR_STREAM_DESTROYED",
		`Cannot call ${what} after a stream was destroyed`
	);
const closedEarly = () =>
	makeError(Error, "ERR_STREAM_PREMATURE_CLOSE", "Premature close");

// Which kind a stream is

/**
 * @param {unknown} value any value
 * @param {boolean=} isStrict whether it must be one that can wait
 * @returns {boolean} whether it is a stream that is read
 */
const isReadableNode = (value, isStrict = false) => {
	if (
		!value ||
		typeof value.pipe !== "function" ||
		typeof value.on !== "function" ||
		(isStrict &&
			(typeof value.pause !== "function" || typeof value.resume !== "function"))
	) {
		return false;
	}
	const { _readableState: reads, _writableState: writes } = value;
	return !writes || (!!reads && reads.readable !== false);
};

const isWritableNode = (/** @type {unknown} */ value) =>
	!!value &&
	typeof value.write === "function" &&
	typeof value.on === "function" &&
	(!value._readableState ||
		!value._writableState ||
		value._writableState.writable !== false);

const isStream = (/** @type {unknown} */ value) =>
	!!value &&
	(!!value._readableState ||
		!!value._writableState ||
		(typeof value.on === "function" &&
			(typeof value.write === "function" || typeof value.pipe === "function")));

/**
 * @param {unknown} value any value
 * @param {boolean=} isAsync whether only an iterable that waits, or one that does not, counts
 * @returns {boolean} whether it can be iterated
 */
const isIterable = (value, isAsync) => {
	if (value === undefined || value === null) return false;
	return (
		(isAsync !== false && typeof value[Symbol.asyncIterator] === "function") ||
		(isAsync !== true && typeof value[Symbol.iterator] === "function")
	);
};

// How far it is

const isDestroyed = (/** @type {object} */ stream) => {
	const state = stream._writableState || stream._readableState;
	return !!(
		stream.destroyed ||
		stream[IS_DESTROYED] ||
		(state && state.destroyed)
	);
};

/**
 * @param {object} stream a stream
 * @param {boolean} isStrict whether `finish` must have been told
 * @returns {boolean | null} whether all that was written to it is gone, `null` for what does not say
 */
const isWritableFinished = (stream, isStrict) => {
	if (!isWritableNode(stream)) return null;
	if (stream.writableFinished === true) return true;
	const state = stream._writableState;
	if (state && state.errored) return false;
	if (!state || typeof state.finished !== "boolean") return null;
	return state.finished || (!isStrict && state.ended && state.length === 0);
};

/**
 * @param {object} stream a stream
 * @param {boolean} isStrict whether `end` must have been told
 * @returns {boolean | null} whether all of it was read, `null` for what does not say
 */
const isReadableFinished = (stream, isStrict) => {
	if (!isReadableNode(stream)) return null;
	const state = stream._readableState;
	if (state && state.errored) return false;
	if (!state || typeof state.endEmitted !== "boolean") return null;
	return state.endEmitted || (!isStrict && state.ended && state.length === 0);
};

const isWritableEnded = (/** @type {object} */ stream) => {
	if (stream.writableEnded === true) return true;
	const state = stream._writableState;
	return !!state && !state.errored && state.ended === true;
};

/**
 * @param {object} stream a stream
 * @returns {boolean | null} whether more can be read from it, `null` for what does not say
 */
const isReadable = (stream) =>
	!stream || typeof stream.readable !== "boolean"
		? null
		: !isDestroyed(stream) &&
			isReadableNode(stream) &&
			stream.readable &&
			!isReadableFinished(stream, true);

/**
 * @param {object} stream a stream
 * @returns {boolean | null} whether more can be written to it, `null` for what does not say
 */
const isWritable = (stream) =>
	!stream || typeof stream.writable !== "boolean"
		? null
		: !isDestroyed(stream) &&
			isWritableNode(stream) &&
			stream.writable &&
			!isWritableEnded(stream);

const isErrored = (/** @type {object} */ stream) => {
	if (!stream) return false;
	const { _readableState: reads, _writableState: writes } = stream;
	return !!(
		stream.readableErrored ||
		stream.writableErrored ||
		(reads && (reads.errorEmitted || reads.errored)) ||
		(writes && (writes.errorEmitted || writes.errored))
	);
};

const errorOf = (/** @type {object} */ stream) =>
	(stream._writableState && stream._writableState.errored) ||
	(stream._readableState && stream._readableState.errored) ||
	null;

// The messages of `http`, which are streams only half.
const isOutgoing = (/** @type {object} */ stream) =>
	typeof stream._closed === "boolean" &&
	typeof stream._defaultKeepAlive === "boolean";
const isServerRequest = (/** @type {object} */ stream) =>
	typeof stream._consuming === "boolean" &&
	typeof stream._dumped === "boolean" &&
	(!stream.req || stream.req.upgradeOrConnect === undefined);
const isRequest = (/** @type {object | undefined} */ stream) =>
	!!stream && !!stream.setHeader && typeof stream.abort === "function";

const isClosed = (/** @type {object} */ stream) => {
	if (typeof stream.closed === "boolean") return stream.closed;
	const { _readableState: reads, _writableState: writes } = stream;
	if (reads || writes) {
		return !!((writes && writes.closed) || (reads && reads.closed));
	}
	return isOutgoing(stream) ? stream._closed : null;
};

const willEmitClose = (/** @type {object} */ stream) => {
	const state = stream._writableState || stream._readableState;
	return state
		? !!(state.autoDestroy && state.emitClose && state.closed === false)
		: isOutgoing(stream) && typeof stream._sent100 === "boolean";
};

// How it is destroyed

/**
 * @param {object} stream a stream
 * @param {(state: object) => void} change what is done to the state of each of its sides
 * @returns {void}
 */
const changeSides = (stream, change) => {
	if (stream._writableState) change(stream._writableState);
	if (stream._readableState) change(stream._readableState);
};

/**
 * @param {object} stream a stream
 * @param {string} name something a state says
 * @returns {boolean} whether one of its sides says so
 */
const eitherSide = (stream, name) =>
	!!(
		(stream._writableState && stream._writableState[name]) ||
		(stream._readableState && stream._readableState[name])
	);

const noteError = (
	/** @type {object} */ stream,
	/** @type {Error} */ error
) => {
	if (!error) return;
	changeSides(stream, (state) => {
		if (!state.errored) state.errored = error;
	});
};

const emitError = (
	/** @type {object} */ stream,
	/** @type {Error} */ error
) => {
	if (eitherSide(stream, "errorEmitted")) return;
	changeSides(stream, (state) => {
		state.errorEmitted = true;
	});
	stream.emit("error", error);
};

const emitClose = (/** @type {object} */ stream) => {
	changeSides(stream, (state) => {
		state.closeEmitted = true;
	});
	if (eitherSide(stream, "emitClose")) stream.emit("close");
};

/**
 * @param {object} stream a stream
 * @param {Error | undefined} error why it is destroyed
 * @param {((error?: Error) => void) | undefined} callback what is told
 * @returns {void}
 */
const runDestroy = (stream, error, callback) => {
	let isCalled = false;
	const done = (/** @type {Error | undefined} */ failure) => {
		if (isCalled) return;
		isCalled = true;
		noteError(stream, failure);
		changeSides(stream, (state) => {
			state.closed = true;
		});
		if (typeof callback === "function") callback(failure);
		nextTick(() => {
			if (failure) emitError(stream, failure);
			emitClose(stream);
		});
	};
	try {
		stream._destroy(error || null, done);
	} catch (err) {
		done(err);
	}
};

/**
 * @param {Error | undefined} inner an error
 * @param {Error | undefined} outer one that came with it
 * @returns {Error | undefined} both as one
 */
const bothErrors = (inner, outer) => {
	if (!inner || !outer || inner === outer) return inner || outer;
	if (Array.isArray(outer.errors)) {
		outer.errors.push(inner);
		return outer;
	}
	const error = new AggregateError([outer, inner], outer.message);
	error.code = outer.code;
	return error;
};

/**
 * A stream's `destroy`.
 * @this {object}
 * @param {Error=} error why
 * @param {((error?: Error) => void)=} callback what is told
 * @returns {object} the stream
 */
const destroy = function (error, callback) {
	if (eitherSide(this, "destroyed")) {
		if (typeof callback === "function") callback();
		return this;
	}
	noteError(this, error);
	changeSides(this, (state) => {
		state.destroyed = true;
	});
	if ((this._writableState || this._readableState).constructed) {
		runDestroy(this, error, callback);
	} else {
		this.once(DESTROY, (/** @type {Error | undefined} */ failure) => {
			runDestroy(this, bothErrors(failure, error), callback);
		});
	}
	return this;
};

/**
 * A stream's `_undestroy`, which makes it as good as new.
 * @this {object}
 * @returns {void}
 */
const undestroy = function () {
	changeSides(this, (state) => {
		state.constructed = true;
		state.closed = false;
		state.closeEmitted = false;
		state.destroyed = false;
		state.errored = null;
		state.errorEmitted = false;
	});
	const { _readableState: reads, _writableState: writes } = this;
	if (reads) {
		reads.reading = false;
		reads.ended = reads.readable === false;
		reads.endEmitted = reads.readable === false;
	}
	if (writes) {
		writes.finalCalled = false;
		writes.prefinished = false;
		writes.ended = writes.writable === false;
		writes.ending = writes.writable === false;
		writes.finished = writes.writable === false;
	}
};

/**
 * @param {object} stream a stream
 * @param {Error=} error what went wrong with it
 * @param {boolean=} isLater whether its listeners are told in the next tick
 * @returns {void}
 */
const errorOrDestroy = (stream, error, isLater = false) => {
	if (eitherSide(stream, "destroyed")) return;
	if (eitherSide(stream, "autoDestroy")) {
		stream.destroy(error);
	} else if (error) {
		noteError(stream, error);
		if (isLater) nextTick(emitError, stream, error);
		else emitError(stream, error);
	}
};

/**
 * Runs a stream's `_construct`, before which nothing else of it runs.
 * @param {object} stream a stream
 * @param {() => void} callback what goes on once it did
 * @returns {void}
 */
const construct = (stream, callback) => {
	if (typeof stream._construct !== "function") return;
	changeSides(stream, (state) => {
		state.constructed = false;
	});
	stream.once(CONSTRUCT, callback);
	// A stream of two sides asks twice.
	if (stream.listenerCount(CONSTRUCT) > 1) return;
	nextTick(() => {
		let isCalled = false;
		const done = (/** @type {Error | undefined} */ error) => {
			if (isCalled) {
				errorOrDestroy(stream, calledTwice(error));
				return;
			}
			isCalled = true;
			changeSides(stream, (state) => {
				state.constructed = true;
			});
			if ((stream._writableState || stream._readableState).destroyed) {
				stream.emit(DESTROY, error);
			} else if (error) {
				errorOrDestroy(stream, error, true);
			} else {
				stream.emit(CONSTRUCT);
			}
		};
		try {
			stream._construct((error) => {
				nextTick(done, error);
			});
		} catch (error) {
			nextTick(done, error);
		}
	});
};

/**
 * Destroys what may be no stream of ours, as well as that goes.
 * @param {object} stream a stream
 * @param {Error | null} error why, `null` for a reason of its own when it was not done
 * @returns {void}
 */
const destroyAny = (stream, error) => {
	if (!stream || isDestroyed(stream)) return;
	const why =
		error || (!isReadable(stream) && !isWritable(stream))
			? error
			: abortError();
	if (isServerRequest(stream)) {
		stream.socket = null;
		stream.destroy(why);
	} else if (isRequest(stream)) {
		stream.abort();
	} else if (isRequest(stream.req)) {
		stream.req.abort();
	} else if (typeof stream.destroy === "function") {
		stream.destroy(why);
	} else if (typeof stream.close === "function") {
		stream.close();
	} else {
		nextTick(() => {
			if (why) stream.emit("error", why);
			nextTick(() => {
				stream.emit("close");
			});
		});
	}
	if (!stream.destroyed) stream[IS_DESTROYED] = true;
};

/**
 * @param {unknown} signal what should be an `AbortSignal`
 * @param {string} name the argument
 * @returns {void}
 */
const checkSignal = (signal, name) => {
	if (
		signal !== undefined &&
		(signal === null || typeof signal !== "object" || !("aborted" in signal))
	) {
		throw wrongType(name, "AbortSignal", signal);
	}
};

/**
 * @param {AbortSignal} signal a signal
 * @param {object} stream what it destroys
 * @returns {object} the stream
 */
const addAbortSignal = (signal, stream) => {
	checkSignal(signal, "signal");
	if (!isStream(stream)) {
		throw wrongType(
			"stream",
			["ReadableStream", "WritableStream", "Stream"],
			stream
		);
	}
	const stop = () => {
		stream.destroy(abortError(signal.reason));
	};
	if (signal.aborted) {
		stop();
	} else {
		signal.addEventListener("abort", stop, { once: true });
		finished(stream, () => {
			signal.removeEventListener("abort", stop);
		});
	}
	return stream;
};

/**
 * `stream.finished`.
 * @param {object} stream a stream
 * @param {object | Function | undefined} options which sides count
 * @param {((error?: Error) => void)=} listener what is told once it is done, or failed
 * @returns {() => void} takes back every listener this added
 */
const finished = (stream, options, listener) => {
	const wanted =
		typeof options === "function" || options === undefined || options === null
			? {}
			: options;
	const told = typeof options === "function" ? options : listener;
	checkObject(wanted, "options");
	checkFunction(told, "callback");
	checkSignal(wanted.signal, "options.signal");
	if (!isStream(stream)) {
		throw wrongType(
			"stream",
			["ReadableStream", "WritableStream", "Stream"],
			stream
		);
	}
	let isDone = false;
	const tell = (/** @type {(Error | undefined)[]} */ ...args) => {
		if (isDone) return;
		isDone = true;
		if (wanted.signal) wanted.signal.removeEventListener("abort", stop);
		Reflect.apply(told, stream, args);
	};
	const {
		readable = isReadableNode(stream),
		writable = isWritableNode(stream)
	} = wanted;
	const { _readableState: reads, _writableState: writes } = stream;
	let waitsForClose =
		willEmitClose(stream) &&
		isReadableNode(stream) === readable &&
		isWritableNode(stream) === writable;
	let isWritten = isWritableFinished(stream, false);
	let isRead = isReadableFinished(stream, false);
	const onFinish = () => {
		isWritten = true;
		if (stream.destroyed) waitsForClose = false;
		if (waitsForClose && (!stream.readable || readable)) return;
		if (!readable || isRead) tell();
	};
	const onEnd = () => {
		isRead = true;
		if (stream.destroyed) waitsForClose = false;
		if (waitsForClose && (!stream.writable || writable)) return;
		if (!writable || isWritten) tell();
	};
	const onLegacyFinish = () => {
		if (!stream.writable) onFinish();
	};
	let isGone = isClosed(stream);
	const onClosed = () => {
		isGone = true;
		const error = errorOf(stream);
		if (error) tell(error);
		else tell();
	};
	const onClose = () => {
		isGone = true;
		const isShort =
			!errorOf(stream) &&
			((readable &&
				!isRead &&
				isReadableNode(stream, true) &&
				!isReadableFinished(stream, false)) ||
				(writable && !isWritten && !isWritableFinished(stream, false)));
		if (isShort) tell(closedEarly());
		else onClosed();
	};
	const onRequest = () => {
		stream.req.on("finish", onFinish);
	};
	/** @type {[string, Function][]} */
	const listeners = [];
	const listen = (/** @type {string} */ event, /** @type {Function} */ run) => {
		listeners.push([event, run]);
		stream.on(event, run);
	};
	if (isRequest(stream)) {
		listen("complete", onFinish);
		if (!waitsForClose) listen("abort", onClose);
		if (stream.req) onRequest();
		else listen("request", onRequest);
	} else if (writable && !writes) {
		listen("end", onLegacyFinish);
		listen("close", onLegacyFinish);
	}
	if (!waitsForClose && typeof stream.aborted === "boolean") {
		listen("aborted", onClose);
	}
	listen("end", onEnd);
	listen("finish", onFinish);
	if (wanted.error !== false) listen("error", tell);
	listen("close", onClose);
	if (isGone) {
		nextTick(onClose);
	} else if ((writes && writes.errorEmitted) || (reads && reads.errorEmitted)) {
		if (!waitsForClose) nextTick(onClosed);
	} else if (
		(!readable &&
			(!waitsForClose || isReadable(stream)) &&
			(isWritten || isWritable(stream) === false) &&
			(!writes || !writes.pendingcb)) ||
		(!writable &&
			(!waitsForClose || isWritable(stream)) &&
			(isRead || isReadable(stream) === false)) ||
		(reads && stream.req && stream.aborted)
	) {
		nextTick(onClosed);
	}
	const cleanUp = () => {
		isDone = true;
		for (const [event, run] of listeners) stream.removeListener(event, run);
		if (stream.req) stream.req.removeListener("finish", onFinish);
		if (wanted.signal) wanted.signal.removeEventListener("abort", stop);
	};
	const stop = () => {
		if (isDone) return;
		cleanUp();
		Reflect.apply(told, stream, [abortError(wanted.signal.reason)]);
	};
	if (wanted.signal && !isGone) {
		if (wanted.signal.aborted) nextTick(stop);
		else wanted.signal.addEventListener("abort", stop, { once: true });
	}
	return cleanUp;
};

/**
 * The first stream there was: an emitter that can be piped.
 * @this {Stream}
 * @param {object=} options its options
 * @returns {void}
 */
function Stream(options) {
	Reflect.apply(EventEmitter, this, [options]);
}
Object.setPrototypeOf(Stream.prototype, EventEmitter.prototype);
Object.setPrototypeOf(Stream, EventEmitter);

/**
 * @param {object} emitter a stream
 * @param {string} event an event
 * @param {Function} listener what runs before the others
 * @returns {void}
 */
const prependListener = (emitter, event, listener) => {
	if (typeof emitter.prependListener === "function") {
		emitter.prependListener(event, listener);
	} else {
		emitter.on(event, listener);
	}
};

Stream.prototype.pipe = function (target, options) {
	const write = (/** @type {unknown} */ chunk) => {
		if (target.writable && target.write(chunk) === false && this.pause) {
			this.pause();
		}
	};
	const goOn = () => {
		if (this.readable && this.resume) this.resume();
	};
	let isEnded = false;
	const end = () => {
		if (isEnded) return;
		isEnded = true;
		target.end();
	};
	const close = () => {
		if (isEnded) return;
		isEnded = true;
		if (typeof target.destroy === "function") target.destroy();
	};
	const fail = function (/** @type {Error} */ error) {
		cleanUp();
		if (this.listenerCount("error") === 0) this.emit("error", error);
	};
	const cleanUp = () => {
		this.removeListener("data", write);
		target.removeListener("drain", goOn);
		this.removeListener("end", end);
		this.removeListener("close", close);
		this.removeListener("error", fail);
		target.removeListener("error", fail);
		this.removeListener("end", cleanUp);
		this.removeListener("close", cleanUp);
		target.removeListener("close", cleanUp);
	};
	this.on("data", write);
	target.on("drain", goOn);
	if (!target._isStdio && (!options || options.end !== false)) {
		this.on("end", end);
		this.on("close", close);
	}
	prependListener(this, "error", fail);
	prependListener(target, "error", fail);
	this.on("end", cleanUp);
	this.on("close", cleanUp);
	target.on("close", cleanUp);
	target.emit("pipe", this);
	return target;
};
Stream.prototype.eventNames = function () {
	const events = this._events || {};
	return Reflect.ownKeys(events).filter(
		(key) =>
			typeof events[key] === "function" ||
			(Array.isArray(events[key]) && events[key].length > 0)
	);
};

/**
 * @param {unknown} chunk what a stream of bytes is given
 * @returns {TypeError} the error saying that it is none
 */
const wrongChunk = (chunk) =>
	wrongType("chunk", ["string", "Buffer", "TypedArray", "DataView"], chunk);

/**
 * @param {unknown} encoding an encoding
 * @returns {TypeError} the error saying that there is none of its name
 */
const unknownEncoding = (encoding) =>
	makeError(TypeError, "ERR_UNKNOWN_ENCODING", `Unknown encoding: ${encoding}`);

const notImplemented = (/** @type {string} */ name) =>
	makeError(
		Error,
		"ERR_METHOD_NOT_IMPLEMENTED",
		`The ${name} method is not implemented`
	);

const nullValue = () =>
	makeError(
		TypeError,
		"ERR_STREAM_NULL_VALUES",
		"May not write null values to stream"
	);

module.exports = {
	Stream,
	addAbortSignal,
	bothErrors,
	calledTwice,
	checkSignal,
	closedEarly,
	construct,
	destroy,
	destroyAny,
	destroyedBefore,
	errorOrDestroy,
	finished,
	getDefaultHighWaterMark,
	highWaterMark,
	isDestroyed,
	isErrored,
	isIterable,
	isReadable,
	isReadableFinished,
	isReadableNode,
	isStream,
	isWritable,
	isWritableNode,
	notImplemented,
	nothing,
	nullValue,
	prependListener,
	setDefaultHighWaterMark,
	undestroy,
	unknownEncoding,
	wrongChunk
};
