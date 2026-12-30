/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Promise` and the queue of jobs, which also goes on with async functions.
 */

const {
	CONFIGURABLE,
	defineConstructor,
	defineGlobal,
	defineMethods,
	defineValue
} = require("./define");
const { AggregateError, TypeError, showPlain } = require("./errors");

const CLASS_PROMISE = 70;
// The place of `PROMISE_PROTOTYPE` among the intrinsics.
const PROTOTYPE_PLACE = 215;
const ENUMERABLE = 2;
const HIDDEN = 5;
const PLAIN = 7;

// A promise's second slot says what it is; its data is the value it settled
// with, or while pending the first of the reactions it owes.
const PENDING = 0;
const FULFILLED = 1;
const REJECTED = 2;

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.PROMISE_PROTOTYPE(prototype);

let firstJob;
let lastJob;

/**
 * @param {(first: unknown, second: unknown, third: unknown) => void} run what the job does
 * @param {unknown} first what it is given
 * @param {unknown} second another value
 * @param {unknown} third a third
 * @param {unknown} context what `AsyncLocalStorage` keeps for it
 * @returns {void}
 */
const enqueue = (run, first, second, third, context) => {
	const job = { run, first, second, third, context, next: undefined };
	if (lastJob === undefined) firstJob = job;
	else lastJob.next = job;
	lastJob = job;
};

/**
 * Runs the jobs, and those they leave, until none is left.
 * @returns {void}
 */
const runJobs = () => {
	while (firstJob !== undefined) {
		const job = firstJob;
		firstJob = job.next;
		if (firstJob === undefined) lastJob = undefined;
		const { run } = job;
		runtime.ASYNC_CONTEXT(job.context);
		run(job.first, job.second, job.third);
	}
	runtime.ASYNC_CONTEXT(undefined);
};
runtime.RUN_JOBS(runJobs);

/**
 * @returns {Promise<unknown>} a new pending promise
 */
const newPromise = () => {
	const promise = runtime.newObject(prototype, CLASS_PROMISE);
	runtime.setExtra(promise, PENDING);
	runtime.setData(promise, undefined);
	return promise;
};

/**
 * @param {unknown} value any value
 * @returns {boolean} whether it is a promise
 */
const isPromise = (value) =>
	runtime.isObject(value) && runtime.classOf(value) === CLASS_PROMISE;

// The pending promises the host waits for, which nothing else may keep.
let watched = [];

// The promises rejected so far with nothing that takes the reason.
let unhandled = [];

/**
 * @returns {Promise<unknown>[]} those, from then on forgotten
 */
const takeUnhandled = () => {
	const taken = unhandled;
	unhandled = [];
	return taken;
};

/**
 * @returns {boolean} whether there is one
 */
const hasUnhandled = () => unhandled.length > 0;

/**
 * @param {Promise<unknown>[]} promises some promises
 * @param {Promise<unknown>} promise another
 * @returns {Promise<unknown>[]} those that are not it
 */
const without = (promises, promise) => {
	const others = [];
	for (let i = 0; i < promises.length; i++) {
		if (promises[i] !== promise) runtime.push(others, promises[i]);
	}
	return others;
};

runtime.WATCH((promise) => {
	// The host takes the reason.
	if (unhandled.length > 0) unhandled = without(unhandled, promise);
	const others = without(watched, promise);
	if (others.length === watched.length) runtime.push(others, promise);
	watched = others;
});

/**
 * What a promise owes once it settles: a call of a handler, whose result goes
 * to a promise or a capability, or an activity going on.
 * @typedef {object} Reaction
 * @property {Function | undefined} onFulfilled the handler of a value
 * @property {Function | undefined} onRejected the handler of a reason
 * @property {Promise<unknown> | undefined} promise a promise only this settles
 * @property {Capability | undefined} capability what is settled by its functions
 * @property {Activity | undefined} activity what waits for the promise itself
 * @property {unknown} context what `AsyncLocalStorage` kept when it was made
 * @property {Reaction | undefined} next the reaction after it
 * @property {Reaction | undefined} last the last one, on the first
 */

/**
 * @typedef {object} Capability
 * @property {object | undefined} promise a promise, of any class
 * @property {Function | undefined} resolve resolves it
 * @property {Function | undefined} reject rejects it
 */

/**
 * Something that waits, an async function for one.
 * @typedef {object} Activity
 * @property {(activity: Activity, mode: number, value: unknown) => void} advance goes on with a value, or a reason when the mode is `1`
 */

/**
 * @param {Reaction} reaction what runs
 * @param {number} status how the promise settled
 * @param {unknown} value with what
 * @returns {void}
 */
const runReaction = (reaction, status, value) => {
	const { activity, promise, capability } = reaction;
	runtime.RUNNING(reaction);
	if (activity !== undefined) {
		const { advance } = activity;
		advance(activity, status === FULFILLED ? 0 : 1, value);
		runtime.RUNNING(undefined);
		return;
	}
	const handler =
		status === FULFILLED ? reaction.onFulfilled : reaction.onRejected;
	let settled = status;
	let result = value;
	if (handler !== undefined) {
		try {
			result = runtime.call(handler, undefined, value);
			settled = FULFILLED;
		} catch (error) {
			result = error;
			settled = REJECTED;
		}
	}
	runtime.RUNNING(undefined);
	if (promise !== undefined) {
		if (settled === FULFILLED) resolvePromise(promise, result);
		else settle(promise, REJECTED, result);
	} else if (capability !== undefined) {
		runtime.call(
			settled === FULFILLED ? capability.resolve : capability.reject,
			undefined,
			result
		);
	}
};

/**
 * @param {Promise<unknown>} promise a pending promise
 * @param {number} status `FULFILLED` or `REJECTED`
 * @param {unknown} value with what
 * @returns {void}
 */
const settle = (promise, status, value) => {
	let reaction = runtime.dataOf(promise);
	runtime.setExtra(promise, status);
	runtime.setData(promise, value);
	if (
		status === REJECTED &&
		reaction === undefined &&
		without(watched, promise).length === watched.length
	) {
		runtime.push(unhandled, promise);
	}
	while (reaction !== undefined) {
		const { next } = reaction;
		enqueue(runReaction, reaction, status, value, reaction.context);
		reaction = next;
	}
};

/**
 * @param {Promise<unknown>} promise the promise to settle
 * @param {object} thenable what it takes after
 * @param {Function} then its `then`
 * @returns {void}
 */
const runThenable = (promise, thenable, then) => {
	const functions = makeResolving(promise);
	try {
		runtime.call(then, thenable, functions.resolve, functions.reject);
	} catch (error) {
		runtime.call(functions.reject, undefined, error);
	}
};

/**
 * What a promise's resolve function does the first time.
 * @param {Promise<unknown>} promise the promise
 * @param {unknown} resolution its value, or what it takes after
 * @returns {void}
 */
const resolvePromise = (promise, resolution) => {
	if (!runtime.isObject(resolution)) {
		settle(promise, FULFILLED, resolution);
		return;
	}
	if (resolution === promise) {
		settle(
			promise,
			REJECTED,
			new TypeError("Chaining cycle detected for promise #<Promise>")
		);
		return;
	}
	let then;
	try {
		({ then } = resolution);
	} catch (error) {
		settle(promise, REJECTED, error);
		return;
	}
	if (typeof then === "function") {
		enqueue(runThenable, promise, resolution, then, runtime.ASYNC_CONTEXT());
	} else {
		settle(promise, FULFILLED, resolution);
	}
};

/**
 * @param {Promise<unknown>} promise a promise
 * @returns {Capability} it and the functions that settle it, once
 */
const makeResolving = (promise) => {
	let isResolved = false;
	// In a list, as a function a property is given to takes its name.
	const functions = [
		(resolution) => {
			if (isResolved) return;
			isResolved = true;
			resolvePromise(promise, resolution);
		},
		(reason) => {
			if (isResolved) return;
			isResolved = true;
			settle(promise, REJECTED, reason);
		}
	];
	return { promise, resolve: functions[0], reject: functions[1] };
};

/**
 * @param {Function} callback a function written as an argument, so nameless
 * @returns {Function} it
 */
const anonymous = (callback) => callback;

/**
 * `NewPromiseCapability`.
 * @param {Function} constructor a constructor of promises
 * @param {string=} method the method of `Promise` that needs one
 * @returns {Capability} a new promise of it, and what settles that
 */
const newCapability = (constructor, method = "") => {
	if (constructor === PromiseClass) return makeResolving(newPromise());
	if (method !== "" && !runtime.isObject(constructor)) {
		throw new TypeError(`Promise.${method} called on non-object`);
	}
	if (!runtime.isConstructor(constructor)) {
		throw new TypeError(`${showPlain(constructor)} is not a constructor`);
	}
	const capability = {
		promise: undefined,
		resolve: undefined,
		reject: undefined
	};
	const executor = anonymous((resolve, reject) => {
		if (capability.resolve !== undefined || capability.reject !== undefined) {
			throw new TypeError(
				"Promise executor has already been invoked with non-undefined arguments"
			);
		}
		capability.resolve = resolve;
		capability.reject = reject;
	});
	const promise = runtime.construct(constructor, constructor, executor);
	if (
		typeof capability.resolve !== "function" ||
		typeof capability.reject !== "function"
	) {
		throw new TypeError("Promise resolve or reject function is not callable");
	}
	capability.promise = promise;
	return capability;
};

/**
 * `PromiseResolve`.
 * @param {Function} constructor a constructor of promises
 * @param {unknown} value any value
 * @returns {object} it when it is one of its promises, else one resolved with it
 */
const promiseResolve = (constructor, value) => {
	if (isPromise(value) && value.constructor === constructor) return value;
	if (constructor === PromiseClass) {
		const promise = newPromise();
		resolvePromise(promise, value);
		return promise;
	}
	const { promise, resolve } = newCapability(constructor);
	runtime.call(resolve, undefined, value);
	return promise;
};

/**
 * @param {Promise<unknown>} promise a promise
 * @param {Reaction} reaction what it owes once it settles
 * @returns {void}
 */
const react = (promise, reaction) => {
	const status = runtime.extraOf(promise);
	const held = runtime.dataOf(promise);
	if (status !== PENDING) {
		if (status === REJECTED && unhandled.length > 0) {
			unhandled = without(unhandled, promise);
		}
		enqueue(runReaction, reaction, status, held, reaction.context);
	} else if (held === undefined) {
		reaction.last = reaction;
		runtime.setData(promise, reaction);
	} else {
		held.last.next = reaction;
		held.last = reaction;
	}
};

/**
 * `PerformPromiseThen`.
 * @param {Promise<unknown>} promise a promise
 * @param {unknown} onFulfilled the handler of a value
 * @param {unknown} onRejected the handler of a reason
 * @param {Promise<unknown> | undefined} derived a promise only this settles
 * @param {Capability | undefined} capability what is settled by its functions
 * @returns {void}
 */
const performThen = (promise, onFulfilled, onRejected, derived, capability) => {
	react(promise, {
		onFulfilled: typeof onFulfilled === "function" ? onFulfilled : undefined,
		onRejected: typeof onRejected === "function" ? onRejected : undefined,
		promise: derived,
		capability,
		activity: undefined,
		context: runtime.ASYNC_CONTEXT(),
		next: undefined,
		last: undefined
	});
};

/**
 * `Await`: throws when the value's `constructor` does.
 * @param {unknown} value what is waited for
 * @param {Activity} activity what goes on then
 * @returns {void}
 */
const awaitValue = (value, activity) => {
	react(promiseResolve(PromiseClass, value), {
		onFulfilled: undefined,
		onRejected: undefined,
		promise: undefined,
		capability: undefined,
		activity,
		context: runtime.ASYNC_CONTEXT(),
		next: undefined,
		last: undefined
	});
};

/**
 * `SpeciesConstructor`.
 * @param {object} object an object
 * @param {Function} fallback the constructor when it names none
 * @returns {Function} the constructor of the objects derived from it
 */
const speciesConstructor = (object, fallback) => {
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
 * @param {(resolve: (value: unknown) => void, reject: (reason: unknown) => void) => void} executor what settles it
 * @returns {Promise<unknown>} a new promise
 */
const PromiseClass = function (executor) {
	if (new.target === undefined) {
		throw new TypeError("Promise constructor cannot be invoked without 'new'");
	}
	if (typeof executor !== "function") {
		throw new TypeError(
			`Promise resolver ${showPlain(executor)} is not a function`
		);
	}
	const promise = runtime.createFrom(
		new.target,
		PROTOTYPE_PLACE,
		CLASS_PROMISE
	);
	runtime.setExtra(promise, PENDING);
	runtime.setData(promise, undefined);
	const { resolve, reject } = makeResolving(promise);
	try {
		runtime.call(executor, undefined, resolve, reject);
	} catch (error) {
		runtime.call(reject, undefined, error);
	}
	return promise;
};
defineConstructor("Promise", 1, PromiseClass, prototype);

defineMethods(prototype, {
	then(onFulfilled, onRejected) {
		if (!isPromise(this)) {
			throw new TypeError(
				`Method Promise.prototype.then called on incompatible receiver ${showPlain(this)}`
			);
		}
		const constructor = speciesConstructor(this, PromiseClass);
		if (constructor === PromiseClass) {
			const derived = newPromise();
			performThen(this, onFulfilled, onRejected, derived, undefined);
			return derived;
		}
		const capability = newCapability(constructor);
		performThen(this, onFulfilled, onRejected, undefined, capability);
		return capability.promise;
	},
	catch(onRejected) {
		return this.then(undefined, onRejected);
	},
	finally(onFinally) {
		if (!runtime.isObject(this)) {
			throw new TypeError("Promise.prototype.finally called on a non-object");
		}
		const constructor = speciesConstructor(this, PromiseClass);
		if (typeof onFinally !== "function") {
			return this.then(onFinally, onFinally);
		}
		const after = () => {
			const result = runtime.call(onFinally, undefined);
			return promiseResolve(constructor, result);
		};
		return this.then(
			(value) => after().then(() => value),
			(err) =>
				after().then(() => {
					throw err;
				})
		);
	}
});
defineValue(prototype, runtime.SYMBOL_TO_STRING_TAG(), "Promise", CONFIGURABLE);

/**
 * @param {Function} constructor a constructor of promises
 * @returns {Function} its `resolve`
 */
const resolveOf = (constructor) => {
	const { resolve } = constructor;
	if (typeof resolve !== "function") {
		throw new TypeError("Promise resolve or reject function is not callable");
	}
	return resolve;
};

/**
 * How a combinator takes each promise's outcome.
 * @typedef {object} Combination
 * @property {unknown} values what it gathers: an array, or an object by key
 * @property {number} remaining how many are not settled yet, and one for the loop
 * @property {Capability} capability what it settles
 * @property {(combination: Combination) => void} finish ends it once none remains
 */

/**
 * @param {Combination} combination a combinator's state
 * @returns {void}
 */
const settleOne = (combination) => {
	combination.remaining--;
	if (combination.remaining === 0) {
		const { finish } = combination;
		finish(combination);
	}
};

/**
 * @param {Combination} combination a combinator's state
 * @returns {void}
 */
const fulfill = ({ capability, values }) => {
	runtime.call(capability.resolve, undefined, values);
};

/**
 * @param {Combination} combination a combinator's state
 * @param {number | string | symbol} key where the outcome goes
 * @param {number} status `PENDING` for a value as it is, else how the promise settled
 * @param {{ isCalled: boolean }} once shared by the two handlers of one promise
 * @returns {Function} the handler that gathers it
 */
const gather = (combination, key, status, once) =>
	anonymous((value) => {
		if (once.isCalled) return;
		once.isCalled = true;
		runtime.defineData(
			combination.values,
			key,
			status === PENDING
				? value
				: status === FULFILLED
					? { status: "fulfilled", value }
					: { status: "rejected", reason: value },
			PLAIN
		);
		settleOne(combination);
	});

// What a combinator does with a promise's outcome, by its number.
const ALL = 0;
const ALL_SETTLED = 1;
const ANY = 2;
const RACE = 3;
const METHODS = ["all", "allSettled", "any", "race"];

/**
 * @param {number} kind which combinator
 * @param {Combination} combination its state
 * @param {number | string | symbol} key the promise's place
 * @param {object} promise the promise
 * @returns {void}
 */
const include = (kind, combination, key, promise) => {
	const { capability } = combination;
	if (kind === RACE) {
		promise.then(capability.resolve, capability.reject);
		return;
	}
	const once = { isCalled: false };
	const onFulfilled =
		kind === ANY
			? capability.resolve
			: gather(combination, key, kind === ALL ? PENDING : FULFILLED, once);
	const onRejected =
		kind === ALL
			? capability.reject
			: gather(combination, key, kind === ANY ? PENDING : REJECTED, once);
	combination.remaining++;
	promise.then(onFulfilled, onRejected);
};

/**
 * `Promise.all` and the like.
 * @param {Function} constructor a constructor of promises
 * @param {Iterable<unknown>} iterable what gives the promises
 * @param {number} kind which combinator
 * @returns {object} the promise of the outcome
 */
const combine = (constructor, iterable, kind) => {
	const capability = newCapability(constructor, METHODS[kind]);
	let iterator;
	try {
		const resolve = resolveOf(constructor);
		iterator = runtime.startIterator(iterable);
		const values = [];
		const combination = {
			values,
			remaining: 1,
			capability,
			finish: kind === ANY ? rejectAll : fulfill
		};
		for (let index = 0; ; index++) {
			const item = runtime.stepIterator(iterator);
			if (runtime.isHole(item)) break;
			if (kind !== RACE) runtime.push(values, undefined);
			include(
				kind,
				combination,
				index,
				runtime.call(resolve, constructor, item)
			);
		}
		if (kind !== RACE) settleOne(combination);
	} catch (error) {
		if (iterator !== undefined) {
			try {
				runtime.closeIterator(iterator, 0);
			} catch (_) {
				// The first error is the one that counts.
			}
		}
		runtime.call(capability.reject, undefined, error);
	}
	return capability.promise;
};

/**
 * `Promise.allKeyed` and `Promise.allSettledKeyed`.
 * @param {Function} constructor a constructor of promises
 * @param {unknown} promises an object whose own properties are promises
 * @param {number} kind which combinator
 * @returns {object} the promise of an object of their outcomes
 */
const combineKeyed = (constructor, promises, kind) => {
	const capability = newCapability(constructor);
	try {
		const resolve = resolveOf(constructor);
		if (!runtime.isObject(promises)) {
			throw new TypeError(`${showPlain(promises)} is not an object`);
		}
		const values = runtime.newObject(null, 0);
		const combination = { values, remaining: 1, capability, finish: fulfill };
		const names = runtime.ownKeys(promises);
		for (let i = 0; i < names.length; i++) {
			const key = runtime.toKey(names[i]);
			if (
				!runtime.getOwn(promises, key) ||
				(runtime.foundFlags() & ENUMERABLE) === 0
			) {
				continue;
			}
			const item = promises[names[i]];
			// In the order of the names, whichever settles first.
			runtime.defineData(values, key, undefined, PLAIN);
			include(kind, combination, key, runtime.call(resolve, constructor, item));
		}
		settleOne(combination);
	} catch (error) {
		runtime.call(capability.reject, undefined, error);
	}
	return capability.promise;
};

/**
 * @param {Combination} combination the state of `Promise.any`
 * @returns {void}
 */
const rejectAll = ({ capability, values }) => {
	const error = new AggregateError([], "All promises were rejected");
	defineValue(error, "errors", values, HIDDEN);
	runtime.call(capability.reject, undefined, error);
};

defineMethods(PromiseClass, {
	all(iterable) {
		return combine(this, iterable, ALL);
	},
	allSettled(iterable) {
		return combine(this, iterable, ALL_SETTLED);
	},
	any(iterable) {
		return combine(this, iterable, ANY);
	},
	race(iterable) {
		return combine(this, iterable, RACE);
	},
	allKeyed(promises) {
		return combineKeyed(this, promises, ALL);
	},
	allSettledKeyed(promises) {
		return combineKeyed(this, promises, ALL_SETTLED);
	},
	reject(reason) {
		const { promise, reject } = newCapability(this);
		runtime.call(reject, undefined, reason);
		return promise;
	},
	resolve(value) {
		if (!runtime.isObject(this)) {
			throw new TypeError("PromiseResolve called on non-object");
		}
		return promiseResolve(this, value);
	},
	try(callback, ...args) {
		if (!runtime.isObject(this)) {
			throw new TypeError("Promise.try called on non-object");
		}
		let result;
		try {
			result = runtime.callArray(callback, undefined, args);
		} catch (error) {
			const { promise, reject } = newCapability(this);
			runtime.call(reject, undefined, error);
			return promise;
		}
		return promiseResolve(this, result);
	},
	withResolvers() {
		const { promise, resolve, reject } = newCapability(this, "withResolvers");
		return { promise, resolve, reject };
	},
	get [runtime.SYMBOL_SPECIES()]() {
		return this;
	}
});

defineGlobal(
	"queueMicrotask",
	{
		queueMicrotask(callback) {
			if (typeof callback !== "function") {
				throw new TypeError(
					'The "callback" argument must be of type function.'
				);
			}
			enqueue(
				runCallback,
				callback,
				undefined,
				undefined,
				runtime.ASYNC_CONTEXT()
			);
		}
	}.queueMicrotask
);

/**
 * @param {Function} callback what `queueMicrotask` was given
 * @returns {void}
 */
const runCallback = (callback) => {
	runtime.call(callback, undefined);
};

/**
 * @param {Promise<unknown>} promise a pending promise only its maker settles
 * @param {unknown} reason why it is rejected
 * @returns {void}
 */
const rejectPromise = (promise, reason) => settle(promise, REJECTED, reason);

module.exports = {
	Promise: PromiseClass,
	awaitValue,
	enqueue,
	hasUnhandled,
	isPromise,
	newCapability,
	newPromise,
	performThen,
	promiseResolve,
	rejectPromise,
	resolvePromise,
	runJobs,
	takeUnhandled
};
