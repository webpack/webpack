/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `async_hooks`: `AsyncLocalStorage` and `AsyncResource`, and none of the hooks
 * that are told of every callback.
 */

const { checkFunction, checkString, notSupported } = require("./errors");

/**
 * What every storage keeps for what runs now: never changed, as others go on
 * with it. The library's own callbacks hand it on, see `ASYNC_CONTEXT`.
 * @returns {Map<AsyncLocalStorage, unknown> | undefined} it
 */
const current = () => runtime.ASYNC_CONTEXT();

/**
 * @param {Map<AsyncLocalStorage, unknown> | undefined} context what is kept
 * @param {Function} callback what runs with it
 * @param {unknown} receiver its `this`
 * @param {unknown[]} args its arguments
 * @returns {unknown} what it returns
 */
const runWith = (context, callback, receiver, args) => {
	const before = current();
	runtime.ASYNC_CONTEXT(context);
	try {
		return Reflect.apply(callback, receiver, args);
	} finally {
		runtime.ASYNC_CONTEXT(before);
	}
};

let count = 1;

class AsyncResource {
	#context = current();

	#id = ++count;

	constructor(type) {
		checkString(type, "type");
	}

	runInAsyncScope(callback, receiver, ...args) {
		return runWith(this.#context, callback, receiver, args);
	}

	emitDestroy() {
		return this;
	}

	asyncId() {
		return this.#id;
	}

	triggerAsyncId() {
		return 1;
	}

	bind(callback) {
		checkFunction(callback, "fn");
		const context = this.#context;
		const bound = function (/** @type {unknown[]} */ ...args) {
			return runWith(context, callback, this, args);
		};
		Object.defineProperty(bound, "length", {
			value: callback.length,
			configurable: true
		});
		return bound;
	}

	static bind(callback, type) {
		return new AsyncResource(
			type || callback.name || "bound-anonymous-fn"
		).bind(callback);
	}
}

class AsyncLocalStorage {
	#fallback;

	constructor(options = {}) {
		this.#fallback = options.defaultValue;
		this.name = options.name || "";
	}

	static bind(callback) {
		return AsyncResource.bind(callback);
	}

	static snapshot() {
		return AsyncResource.bind((callback, ...args) => callback(...args));
	}

	#with(store) {
		return new Map(current() || []).set(this, store);
	}

	run(store, callback, ...args) {
		return runWith(this.#with(store), callback, null, args);
	}

	exit(callback, ...args) {
		const context = new Map(current() || []);
		context.delete(this);
		return runWith(context, callback, null, args);
	}

	enterWith(store) {
		runtime.ASYNC_CONTEXT(this.#with(store));
	}

	getStore() {
		const context = current();
		return context !== undefined && context.has(this)
			? context.get(this)
			: this.#fallback;
	}

	disable() {
		const context = new Map(current() || []);
		context.delete(this);
		runtime.ASYNC_CONTEXT(context);
	}
}

module.exports = {
	AsyncLocalStorage,
	AsyncResource,
	createHook: () => {
		throw notSupported("async_hooks.createHook");
	},
	executionAsyncId: () => {
		throw notSupported("async_hooks.executionAsyncId");
	},
	executionAsyncResource: () => {
		throw notSupported("async_hooks.executionAsyncResource");
	},
	triggerAsyncId: () => {
		throw notSupported("async_hooks.triggerAsyncId");
	}
};
