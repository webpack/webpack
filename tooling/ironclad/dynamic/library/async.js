/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Async functions, async generators, the iterators `for await` reads, and the
 * prototypes of the functions that make coroutines.
 */

const { CONFIGURABLE, defineMethods, defineValue } = require("./define");
const { EvalError, TypeError, show } = require("./errors");
const { generatorPrototype } = require("./iterators");
const {
	Promise: PromiseClass,
	awaitValue,
	newPromise,
	performThen,
	promiseResolve,
	rejectPromise,
	resolvePromise
} = require("./promises");

const CLASS_FROM_SYNC = 72;
const CLASS_ASYNC_GENERATOR = 73;

// Why a coroutine stopped: see `lower.js`.
const STOP_RETURN = 0;
const STOP_AWAIT = 3;

// Async functions

/**
 * Runs an async function up to its next `await`, or its end.
 * @param {{ state: unknown, promise: Promise<unknown> }} activity the function's coroutine and the promise of its result
 * @param {number} mode `0` to go on with a value, `1` to throw it
 * @param {unknown} value the value
 * @returns {void}
 */
const advanceFunction = (activity, mode, value) => {
	const { state, promise } = activity;
	let given = value;
	let how = mode;
	for (;;) {
		let result;
		try {
			result = runtime.resume(state, how, given);
		} catch (error) {
			rejectPromise(promise, error);
			return;
		}
		if (runtime.stopOf(state) !== STOP_AWAIT) {
			resolvePromise(promise, result);
			return;
		}
		try {
			awaitValue(result, activity);
			return;
		} catch (error) {
			// A getter of the value awaited threw: `await` throws it.
			how = 1;
			given = error;
		}
	}
};

runtime.START_ASYNC((state) => {
	const promise = newPromise();
	advanceFunction({ advance: advanceFunction, state, promise }, 0, undefined);
	return promise;
});

// Async generators

/**
 * A call of `next`, `throw` or `return` not answered yet.
 * @typedef {object} GeneratorRequest
 * @property {number} mode `0`, `1` or `2`, as the coroutine is resumed
 * @property {unknown} value what it was given
 * @property {Promise<object>} promise the promise it returned
 * @property {GeneratorRequest | undefined} next the call after it
 */

const NOT_STARTED = 0;
const SUSPENDED = 1;
const RUNNING = 2;
const DRAINING = 3;
const COMPLETED = 4;

/**
 * What an async generator's data is.
 * @typedef {object} GeneratorRecord
 * @property {(record: GeneratorRecord, mode: number, value: unknown) => void} advance goes on with what the generator awaited
 * @property {unknown} state its coroutine
 * @property {number} status what it is doing
 * @property {GeneratorRequest | undefined} first the call it answers next
 * @property {GeneratorRequest | undefined} last the last one
 * @property {Activity} returning answers a `return` once its value settled
 */

/**
 * Answers the first request.
 * @param {GeneratorRecord} record the generator
 * @param {boolean} isThrown whether with an error
 * @param {unknown} value the value or the error
 * @param {boolean} done whether the generator is done
 * @returns {void}
 */
const answer = (record, isThrown, value, done) => {
	const { first } = record;
	record.first = first.next;
	if (first.next === undefined) record.last = undefined;
	if (isThrown) rejectPromise(first.promise, value);
	else resolvePromise(first.promise, { value, done });
};

/**
 * Answers what a generator that is done is still asked.
 * @param {GeneratorRecord} record the generator
 * @returns {void}
 */
const drain = (record) => {
	while (record.first !== undefined) {
		const { mode, value } = record.first;
		if (mode === 2) {
			record.status = DRAINING;
			try {
				awaitValue(value, record.returning);
				return;
			} catch (error) {
				answer(record, true, error, true);
			}
		} else {
			answer(record, mode === 1, mode === 1 ? value : undefined, true);
		}
	}
	record.status = COMPLETED;
};

/**
 * @param {{ record: GeneratorRecord }} activity the wait of a `return`
 * @param {number} mode `1` when its value was rejected
 * @param {unknown} value what it settled with
 * @returns {void}
 */
const advanceReturn = ({ record }, mode, value) => {
	answer(record, mode === 1, value, true);
	drain(record);
};

/**
 * Runs an async generator up to its next `await`, a `yield` nobody asked past, or its end.
 * @param {GeneratorRecord} record the generator
 * @param {number} mode how it is resumed
 * @param {unknown} value with what
 * @returns {void}
 */
const advanceGenerator = (record, mode, value) => {
	const { state } = record;
	let how = mode;
	let given = value;
	record.status = RUNNING;
	for (;;) {
		let result;
		try {
			result = runtime.resume(state, how, given);
		} catch (error) {
			record.status = DRAINING;
			answer(record, true, error, true);
			drain(record);
			return;
		}
		const stop = runtime.stopOf(state);
		if (stop === STOP_AWAIT) {
			try {
				awaitValue(result, record);
				return;
			} catch (error) {
				how = 1;
				given = error;
				continue;
			}
		}
		if (stop === STOP_RETURN) {
			record.status = DRAINING;
			answer(record, false, result, true);
			drain(record);
			return;
		}
		answer(record, false, result, false);
		const { first } = record;
		if (first === undefined) {
			record.status = SUSPENDED;
			return;
		}
		how = first.mode;
		given = first.value;
	}
};

/**
 * @param {object} generator what `next`, `throw` or `return` was called on
 * @param {number} mode which one
 * @param {unknown} value what it was given
 * @param {string} name its name
 * @returns {Promise<object>} the promise of the iterator's result
 */
const request = (generator, mode, value, name) => {
	const promise = newPromise();
	if (
		!runtime.isObject(generator) ||
		runtime.classOf(generator) !== CLASS_ASYNC_GENERATOR
	) {
		rejectPromise(
			promise,
			new TypeError(
				`${name} method called on incompatible receiver ${show(generator)}`
			)
		);
		return promise;
	}
	const record = runtime.dataOf(generator);
	const { status } = record;
	if (mode === 1 && status === NOT_STARTED) record.status = COMPLETED;
	const asked = { mode, value, promise, next: undefined };
	if (record.last === undefined) record.first = asked;
	else record.last.next = asked;
	record.last = asked;
	if (status === SUSPENDED || (status === NOT_STARTED && mode === 0)) {
		advanceGenerator(record, mode, value);
	} else if (status === NOT_STARTED || status === COMPLETED) {
		drain(record);
	}
	return promise;
};

const asyncIteratorPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
defineMethods(asyncIteratorPrototype, {
	[runtime.SYMBOL_ASYNC_ITERATOR()]() {
		return this;
	},
	[runtime.SYMBOL_ASYNC_DISPOSE()]() {
		const promise = newPromise();
		let result;
		try {
			const close = this.return;
			if (close === undefined || close === null) {
				resolvePromise(promise, undefined);
				return promise;
			}
			result = promiseResolve(PromiseClass, runtime.call(close, this));
		} catch (error) {
			rejectPromise(promise, error);
			return promise;
		}
		performThen(result, () => undefined, undefined, promise, undefined);
		return promise;
	}
});

const asyncGeneratorPrototype = runtime.newObject(asyncIteratorPrototype, 0);
defineMethods(asyncGeneratorPrototype, {
	next(value) {
		return request(this, 0, value, "next");
	},
	return(value) {
		return request(this, 2, value, "return");
	},
	throw(value) {
		return request(this, 1, value, "throw");
	}
});

runtime.START_ASYNC_GENERATOR((state) => {
	runtime.resume(state, 0, undefined);
	const own = runtime.calleeOf(state).prototype;
	const generator = runtime.newObject(
		runtime.isObject(own) ? own : asyncGeneratorPrototype,
		CLASS_ASYNC_GENERATOR
	);
	const record = {
		advance: advanceGenerator,
		state,
		status: NOT_STARTED,
		first: undefined,
		last: undefined,
		returning: undefined
	};
	record.returning = { advance: advanceReturn, record };
	runtime.setData(generator, record);
	return generator;
});

// The async iterator of a sync one

const fromSyncPrototype = runtime.newObject(asyncIteratorPrototype, 0);

/**
 * Closes an iterator as an error leaves its loop.
 * @param {object} iterator the iterator
 * @returns {void}
 */
const closeQuietly = (iterator) => {
	try {
		const close = iterator.return;
		if (close !== undefined && close !== null) runtime.call(close, iterator);
	} catch (_) {
		// The error that closed it is the one that counts.
	}
};

/**
 * `AsyncFromSyncIteratorContinuation`.
 * @param {object} result the sync iterator's result
 * @param {Promise<object>} promise the promise of the async one's
 * @param {object} iterator the sync iterator
 * @param {boolean} closes whether a rejected value closes it
 * @returns {void}
 */
const continueFromSync = (result, promise, iterator, closes) => {
	let isOpen = false;
	let wrapper;
	let done;
	try {
		done = runtime.toBoolean(result.done);
		const { value } = result;
		isOpen = closes && !done;
		wrapper = promiseResolve(PromiseClass, value);
	} catch (error) {
		if (isOpen) closeQuietly(iterator);
		rejectPromise(promise, error);
		return;
	}
	performThen(
		wrapper,
		(value) => ({ value, done }),
		isOpen
			? (error) => {
					closeQuietly(iterator);
					throw error;
				}
			: undefined,
		promise,
		undefined
	);
};

/**
 * @param {unknown} result what a sync iterator's method returned
 * @returns {object} it, checked
 */
const checkResult = (result) => {
	if (!runtime.isObject(result)) {
		throw new TypeError(`Iterator result ${show(result)} is not an object`);
	}
	return result;
};

defineMethods(fromSyncPrototype, {
	next(...args) {
		const { iterator, next } = runtime.dataOf(this);
		const promise = newPromise();
		try {
			const result = checkResult(runtime.callArray(next, iterator, args));
			continueFromSync(result, promise, iterator, true);
		} catch (error) {
			rejectPromise(promise, error);
		}
		return promise;
	},
	return(...args) {
		const { iterator } = runtime.dataOf(this);
		const promise = newPromise();
		try {
			const close = iterator.return;
			if (close === undefined || close === null) {
				resolvePromise(promise, {
					value: args.length > 0 ? args[0] : undefined,
					done: true
				});
				return promise;
			}
			const result = checkResult(runtime.callArray(close, iterator, args));
			continueFromSync(result, promise, iterator, false);
		} catch (error) {
			rejectPromise(promise, error);
		}
		return promise;
	},
	throw(...args) {
		const { iterator } = runtime.dataOf(this);
		const promise = newPromise();
		try {
			const method = iterator.throw;
			if (method === undefined || method === null) {
				const close = iterator.return;
				if (close !== undefined && close !== null) {
					checkResult(runtime.call(close, iterator));
				}
				throw new TypeError("The iterator does not provide a 'throw' method");
			}
			const result = checkResult(runtime.callArray(method, iterator, args));
			continueFromSync(result, promise, iterator, true);
		} catch (error) {
			rejectPromise(promise, error);
		}
		return promise;
	}
});

runtime.START_ASYNC_ITERATOR((value) => {
	const method = value[runtime.SYMBOL_ASYNC_ITERATOR()];
	if (method !== undefined && method !== null) {
		return runtime.iteratorOf(runtime.call(method, value));
	}
	const start = value[runtime.SYMBOL_ITERATOR()];
	if (typeof start !== "function") {
		throw new TypeError(`${show(value)} is not async iterable`);
	}
	const iterator = runtime.call(start, value);
	if (!runtime.isObject(iterator)) {
		throw new TypeError(
			"Result of the Symbol.iterator method is not an object"
		);
	}
	const { next } = iterator;
	const wrapped = runtime.newObject(fromSyncPrototype, CLASS_FROM_SYNC);
	runtime.setData(wrapped, { iterator, next });
	return runtime.iteratorOf(wrapped);
});

runtime.FAIL_DELEGATE(() => {
	throw new TypeError("The iterator does not provide a 'throw' method");
});

// The functions themselves

const { constructor: FunctionClass } = runtime.FUNCTION_PROTOTYPE();

/**
 * @param {string} name the name of a class of functions
 * @param {object | undefined} instances the prototype of what they return, when that is an object of its own
 * @returns {object} their prototype
 */
const functionPrototype = (name, instances) => {
	const prototype = runtime.newObject(runtime.FUNCTION_PROTOTYPE(), 0);
	const constructor = function () {
		throw new EvalError(
			"Code generation from strings disallowed for this context"
		);
	};
	runtime.setObjectFlags(constructor, runtime.objectFlags(constructor) | 256);
	runtime.setPrototype(constructor, FunctionClass);
	defineValue(constructor, "length", 1, CONFIGURABLE);
	defineValue(constructor, "name", name, CONFIGURABLE);
	defineValue(constructor, "prototype", prototype, 0);
	defineValue(prototype, "constructor", constructor, CONFIGURABLE);
	if (instances !== undefined) {
		defineValue(prototype, "prototype", instances, CONFIGURABLE);
		defineValue(instances, "constructor", prototype, CONFIGURABLE);
	}
	defineValue(prototype, runtime.SYMBOL_TO_STRING_TAG(), name, CONFIGURABLE);
	return prototype;
};

defineValue(
	asyncGeneratorPrototype,
	runtime.SYMBOL_TO_STRING_TAG(),
	"AsyncGenerator",
	CONFIGURABLE
);
runtime.GENERATOR_PROTOTYPE(generatorPrototype);
runtime.ASYNC_GENERATOR_PROTOTYPE(asyncGeneratorPrototype);
runtime.shapeCoroutines(
	functionPrototype("GeneratorFunction", generatorPrototype),
	functionPrototype("AsyncFunction", undefined),
	functionPrototype("AsyncGeneratorFunction", asyncGeneratorPrototype)
);

module.exports = { advanceFunction, asyncIteratorPrototype };
