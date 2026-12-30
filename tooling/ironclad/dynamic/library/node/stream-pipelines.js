/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What goes from stream to stream: `stream.pipeline`, and the methods of
 * `Readable` that map, filter and collect what is read.
 */

const {
	abortError,
	checkFunction,
	makeError,
	notSupported,
	outOfRange,
	wrongType
} = require("./errors");
const { AbortController } = require("./event-target");
const { nextTick } = require("./process");
const { PassThrough } = require("./stream-duplex");
const { Readable } = require("./stream-readable");
const {
	bothErrors,
	checkSignal,
	closedEarly,
	destroyAny,
	destroyedBefore,
	finished,
	isIterable,
	isReadable,
	isReadableFinished,
	isReadableNode,
	isStream
} = require("./stream-states");

/**
 * @param {string} expected what a function should have returned
 * @param {string} name the function
 * @param {unknown} value what it returned
 * @returns {TypeError} the error saying so
 */
const wrongResult = (expected, name, value) =>
	makeError(
		TypeError,
		"ERR_INVALID_RETURN_VALUE",
		`Expected ${expected} to be returned from the "${name}" function but got ${value === null || typeof value !== "object" ? `type ${typeof value}` : `an instance of ${value.constructor ? value.constructor.name : "Object"}`}.`
	);

/**
 * Writes what an iterable gives to a stream.
 * @param {Iterable<unknown> | AsyncIterable<unknown>} iterable what is read
 * @param {object} target the stream
 * @param {(error?: Error) => void} finish what is told at the end
 * @param {boolean} isEnded whether the stream ends then
 * @returns {Promise<void>} once that was told
 */
const pump = async (iterable, target, finish, isEnded) => {
	/** @type {Error | undefined} */
	let error;
	/** @type {(() => void) | null} */
	let wake = null;
	const goOn = (/** @type {Error | undefined} */ failure) => {
		if (failure) error = failure;
		if (wake === null) return;
		const run = wake;
		wake = null;
		run();
	};
	const wait = () =>
		new Promise((resolve, reject) => {
			const settle = () => {
				if (error) reject(error);
				else resolve();
			};
			if (error) settle();
			else wake = settle;
		});
	target.on("drain", goOn);
	const cleanUp = finished(target, { readable: false }, goOn);
	try {
		if (target.writableNeedDrain) await wait();
		for await (const chunk of iterable) {
			if (!target.write(chunk)) await wait();
		}
		if (isEnded) {
			target.end();
			await wait();
		}
		finish();
	} catch (err) {
		finish(error === err ? err : bothErrors(error, err));
	} finally {
		cleanUp();
		target.off("drain", goOn);
	}
};

/**
 * @param {object} source a stream
 * @param {object} target the stream it is piped into
 * @param {(error?: Error) => void} finish what each of the two tells once it is done
 * @param {(error: Error) => void} fail what is told when one fails
 * @param {boolean} isEnded whether the target ends with the source
 * @returns {() => void} takes back what waits for the target
 */
const connect = (source, target, finish, fail, isEnded) => {
	let hasEnded = false;
	target.on("close", () => {
		if (!hasEnded) fail(closedEarly());
	});
	source.pipe(target, { end: false });
	if (isEnded) {
		const end = () => {
			hasEnded = true;
			target.end();
		};
		if (isReadableFinished(source, true)) nextTick(end);
		else source.once("end", end);
	} else {
		finish();
	}
	finished(source, { readable: true, writable: false }, (error) => {
		const state = source._readableState;
		if (
			error &&
			error.code === "ERR_STREAM_PREMATURE_CLOSE" &&
			state &&
			state.ended &&
			!state.errored &&
			!state.errorEmitted
		) {
			// It has still to be read.
			source.once("end", finish).once("error", finish);
		} else {
			finish(error);
		}
	});
	return finished(target, { readable: false, writable: true }, finish);
};

/**
 * @param {unknown} value a stream or an iterable
 * @returns {AsyncIterable<unknown>} what can be iterated of it
 */
const iterableOf = (value) => {
	if (isIterable(value)) return value;
	if (isReadableNode(value)) return Readable.wrap(value);
	throw wrongType("val", ["Readable", "Iterable", "AsyncIterable"], value);
};

/**
 * @param {unknown[]} given the streams, or one list of them
 * @param {(error?: Error, value?: unknown) => void} callback what is told at the end
 * @param {{ signal?: AbortSignal, end?: boolean }=} options when it stops, and whether the last stream ends
 * @returns {object} the last stream
 */
const runPipeline = (given, callback, options = {}) => {
	const streams =
		given.length === 1 && Array.isArray(given[0]) ? given[0] : given;
	if (streams.length < 2) {
		throw makeError(
			TypeError,
			"ERR_MISSING_ARGS",
			'The "streams" argument must be specified'
		);
	}
	const { signal: outer, end = true } = options;
	checkSignal(outer, "options.signal");
	const controller = new AbortController();
	const { signal } = controller;
	/** @type {(() => void)[]} */
	const cleanUps = [];
	/** @type {((error?: Error) => void)[]} */
	const destroys = [];
	/** @type {Error | undefined} */
	let error;
	/** @type {unknown} */
	let value;
	let waiting = 0;
	let isTold = false;
	const settle = (
		/** @type {Error | undefined} */ failure,
		/** @type {boolean} */ isLast
	) => {
		if (failure && (!error || error.code === "ERR_STREAM_PREMATURE_CLOSE")) {
			error = failure;
		}
		if (!error && !isLast) return;
		while (destroys.length > 0) destroys.shift()(error);
		if (outer) outer.removeEventListener("abort", stop);
		controller.abort();
		if (!isLast) return;
		if (!error) for (const cleanUp of cleanUps) cleanUp();
		if (isTold) return;
		isTold = true;
		nextTick(callback, error, value);
	};
	const finish = (/** @type {Error | undefined} */ failure) => {
		settle(failure, --waiting === 0);
	};
	const fail = (/** @type {Error} */ failure) => {
		settle(failure, false);
	};
	const stop = () => {
		fail(abortError(outer.reason));
	};
	if (outer) {
		if (outer.aborted) nextTick(stop);
		else outer.addEventListener("abort", stop, { once: true });
	}
	/**
	 * @param {object} stream one of them
	 * @param {boolean} isRead whether another one reads it
	 * @param {boolean} isWritten whether another one is piped into it
	 * @returns {() => void} takes back what waits for its end
	 */
	const watch = (stream, isRead, isWritten) => {
		let isDone = false;
		stream.on("close", () => {
			isDone = true;
		});
		destroys.push((failure) => {
			if (isDone) return;
			isDone = true;
			destroyAny(stream, failure || destroyedBefore("pipe"));
		});
		return finished(
			stream,
			{ readable: isRead, writable: isWritten },
			(failure) => {
				isDone = !failure;
			}
		);
	};
	/**
	 * @param {Promise<unknown>} promise what the last function gives
	 * @param {PassThrough} target the stream it is written to
	 * @param {boolean} isEnded whether that ends then
	 * @returns {void}
	 */
	const give = (promise, target, isEnded) => {
		promise.then(
			(item) => {
				value = item;
				if (item !== undefined && item !== null) target.write(item);
				if (isEnded) target.end();
				nextTick(finish);
			},
			(err) => {
				target.destroy(err);
				nextTick(finish, err);
			}
		);
	};
	let result;
	for (const [i, stream] of streams.entries()) {
		const isRead = i < streams.length - 1;
		const isEnded = isRead || end !== false;
		if (isStream(stream)) {
			const isKept = !isRead && isReadable(stream);
			if (isEnded) {
				const cleanUp = watch(stream, isRead, i > 0);
				if (isKept) cleanUps.push(cleanUp);
			}
			const onError = (/** @type {Error | undefined} */ failure) => {
				if (
					failure &&
					failure.name !== "AbortError" &&
					failure.code !== "ERR_STREAM_PREMATURE_CLOSE"
				) {
					fail(failure);
				}
			};
			stream.on("error", onError);
			if (isKept) {
				cleanUps.push(() => {
					stream.removeListener("error", onError);
				});
			}
		}
		if (i === 0) {
			if (typeof stream === "function") {
				result = stream({ signal });
				if (!isIterable(result)) {
					throw wrongResult(
						"Iterable, AsyncIterable or Stream",
						"source",
						result
					);
				}
			} else if (isIterable(stream) || isReadableNode(stream)) {
				result = stream;
			} else {
				throw wrongType(
					"stream",
					["Stream", "Iterable", "AsyncIterable", "Function"],
					stream
				);
			}
		} else if (typeof stream === "function") {
			result = stream(iterableOf(result), { signal });
			if (isRead) {
				if (!isIterable(result, true)) {
					throw wrongResult("AsyncIterable", `transform[${i - 1}]`, result);
				}
				continue;
			}
			// What the last function gives can be read as a stream.
			const last = new PassThrough({ objectMode: true });
			waiting++;
			if (result && typeof result.then === "function") {
				give(result, last, isEnded);
			} else if (isIterable(result, true)) {
				pump(result, last, finish, isEnded);
			} else {
				throw wrongResult("AsyncIterable or Promise", "destination", result);
			}
			result = last;
			cleanUps.push(watch(last, false, true));
		} else if (isStream(stream)) {
			if (isReadableNode(result)) {
				waiting += 2;
				const cleanUp = connect(result, stream, finish, fail, isEnded);
				if (isReadable(stream) && !isRead) cleanUps.push(cleanUp);
			} else {
				waiting++;
				pump(iterableOf(result), stream, finish, isEnded);
			}
			result = stream;
		} else {
			throw wrongType("stream", ["Stream", "Function"], stream);
		}
	}
	return result;
};

/**
 * `stream.pipeline`.
 * @param {unknown[]} args the streams, then what is told at the end
 * @returns {object} the last stream
 */
const pipeline = (...args) => {
	const callback = args.pop();
	checkFunction(callback, "streams[stream.length - 1]");
	return runPipeline(args, callback);
};

const isOptions = (/** @type {unknown} */ value) =>
	!!value &&
	typeof value === "object" &&
	!isStream(value) &&
	!isIterable(value) &&
	typeof value.then !== "function";

const promises = {
	finished: (/** @type {object} */ stream, /** @type {object=} */ options) =>
		new Promise((resolve, reject) => {
			const cleanUp = finished(stream, options || {}, (error) => {
				if (options && options.cleanup) cleanUp();
				if (error) reject(error);
				else resolve();
			});
		}),
	pipeline: (/** @type {unknown[]} */ ...args) =>
		new Promise((resolve, reject) => {
			const options = isOptions(args[args.length - 1]) ? args.pop() : {};
			runPipeline(
				args,
				(error, value) => {
					if (error) reject(error);
					else resolve(value);
				},
				options
			);
		})
};

// What `Readable` has of an array's methods

/**
 * Refuses the options that change more than when things happen.
 * @param {{ signal?: AbortSignal, concurrency?: number } | undefined} options a method's options
 * @param {string} name the method
 * @returns {AbortSignal} what the callback is told to stop by
 */
const signalOf = (options, name) => {
	const { concurrency = 1, signal } = options || {};
	if (concurrency !== 1) {
		throw notSupported(`Readable.prototype.${name} with a \`concurrency\``);
	}
	checkSignal(signal, "options.signal");
	return signal || new AbortController().signal;
};

const checkGoing = (/** @type {AbortSignal | undefined} */ signal) => {
	if (signal && signal.aborted) throw abortError(signal.reason);
};

const countOf = (/** @type {unknown} */ count) => {
	const number = Number(count);
	if (number < 0) throw outOfRange("number", ">= 0", number);
	return Number.isNaN(number) ? 0 : number;
};

/**
 * @param {object} source what is read
 * @param {(value: unknown, options: { signal: AbortSignal }) => unknown} run what is done with each item
 * @param {object | undefined} options the method's options
 * @param {string} name the method
 * @returns {AsyncGenerator<[unknown, unknown]>} each item with its result
 */
const results = (source, run, options, name) => {
	checkFunction(run, "fn");
	const signal = signalOf(options, name);
	return (async function* () {
		for await (const value of source) {
			checkGoing(signal);
			yield [value, await run(value, { signal })];
		}
	})();
};

/** @type {Record<string, (this: Readable, ...args: EXPECTED_ANY[]) => AsyncGenerator<unknown>>} */
const streaming = {
	map(run, options) {
		const all = results(this, run, options, "map");
		return (async function* () {
			for await (const [, result] of all) yield result;
		})();
	},
	filter(run, options) {
		const all = results(this, run, options, "filter");
		return (async function* () {
			for await (const [value, result] of all) if (result) yield value;
		})();
	},
	flatMap(run, options) {
		const all = results(this, run, options, "flatMap");
		return (async function* () {
			for await (const [, result] of all) yield* result;
		})();
	},
	drop(count, options) {
		let rest = countOf(count);
		signalOf(options, "drop");
		const source = this;
		return (async function* () {
			for await (const value of source) {
				checkGoing(options && options.signal);
				if (rest-- <= 0) yield value;
			}
		})();
	},
	take(count, options) {
		let rest = countOf(count);
		signalOf(options, "take");
		const source = this;
		return (async function* () {
			for await (const value of source) {
				checkGoing(options && options.signal);
				if (rest-- > 0) yield value;
				if (rest <= 0) return;
			}
		})();
	}
};

/** @type {Record<string, (this: Readable, ...args: EXPECTED_ANY[]) => Promise<unknown>>} */
const collecting = {
	async every(run, options) {
		for await (const [, result] of results(this, run, options, "every")) {
			if (!result) return false;
		}
		return true;
	},
	async some(run, options) {
		for await (const [, result] of results(this, run, options, "some")) {
			if (result) return true;
		}
		return false;
	},
	async find(run, options) {
		for await (const [value, result] of results(this, run, options, "find")) {
			if (result) return value;
		}
		return undefined;
	},
	async forEach(run, options) {
		for await (const _item of results(this, run, options, "forEach"));
	},
	async toArray(options) {
		const { signal } = options || {};
		checkSignal(signal, "options.signal");
		const list = [];
		for await (const value of this) {
			checkGoing(signal);
			list.push(value);
		}
		return list;
	},
	async reduce(run, ...rest) {
		checkFunction(run, "reducer");
		const [initial, options] = rest;
		const signal = signalOf(options, "reduce");
		let hasResult = rest.length > 0;
		let result = initial;
		for await (const value of this) {
			checkGoing(signal);
			result = hasResult ? await run(result, value, { signal }) : value;
			hasResult = true;
		}
		if (!hasResult) {
			throw makeError(
				TypeError,
				"ERR_MISSING_ARGS",
				"Reduce of an empty stream requires an initial value"
			);
		}
		return result;
	}
};

const defineMethod = (
	/** @type {string} */ name,
	/** @type {Function} */ run
) => {
	Object.defineProperty(Readable.prototype, name, {
		value: run,
		configurable: true,
		enumerable: false,
		writable: true
	});
};
for (const name of Object.keys(streaming)) {
	defineMethod(name, function (...args) {
		return Readable.from(Reflect.apply(streaming[name], this, args));
	});
}
for (const name of Object.keys(collecting)) {
	defineMethod(name, collecting[name]);
}

module.exports = { pipeline, promises };
