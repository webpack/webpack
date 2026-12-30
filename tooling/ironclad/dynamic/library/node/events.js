/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `events`: `EventEmitter`, `once` and `on`.
 */

const {
	abortError,
	checkFunction,
	makeError,
	outOfRange
} = require("./errors");

const ERROR_MONITOR = Symbol("events.errorMonitor");
const REJECTION = Symbol.for("nodejs.rejection");

let defaultMaximum = 10;

/**
 * @this {EventEmitter}
 * @param {{ captureRejections?: boolean }=} options its options
 * @returns {void}
 */
function EventEmitter(options) {
	EventEmitter.init.call(this, options);
}

/**
 * @param {EventEmitter} emitter an emitter
 * @returns {number} how many listeners of one event it takes without a warning
 */
const maximumOf = (emitter) =>
	emitter._maxListeners === undefined ? defaultMaximum : emitter._maxListeners;

/**
 * @param {EventEmitter} emitter an emitter
 * @param {string | symbol} type an event
 * @param {Function} listener what runs then
 * @param {boolean} isFirst whether it runs before the others
 * @returns {EventEmitter} the emitter
 */
const addListener = (emitter, type, listener, isFirst) => {
	checkFunction(listener, "listener");
	let events = emitter._events;
	if (events === undefined) {
		events = emitter._events = Object.create(null);
		emitter._eventsCount = 0;
	} else if (events.newListener !== undefined) {
		emitter.emit(
			"newListener",
			type,
			listener.listener ? listener.listener : listener
		);
		events = emitter._events;
	}
	const existing = events[type];
	if (existing === undefined) {
		events[type] = listener;
		emitter._eventsCount++;
		return emitter;
	}
	if (typeof existing === "function") {
		events[type] = isFirst ? [listener, existing] : [existing, listener];
	} else if (isFirst) {
		existing.unshift(listener);
	} else {
		existing.push(listener);
	}
	const { length } = events[type];
	const most = maximumOf(emitter);
	if (most > 0 && length > most && !events[type].warned) {
		events[type].warned = true;
		require("./process").emitWarning(
			`Possible EventEmitter memory leak detected. ${length} ${String(type)} listeners added to ${require("./util").inspect(emitter, { depth: -1 })}. MaxListeners is ${most}. Use emitter.setMaxListeners() to increase limit`,
			"MaxListenersExceededWarning"
		);
	}
	return emitter;
};

/**
 * @param {EventEmitter} emitter an emitter
 * @param {string | symbol} type an event
 * @param {Function} listener what runs once
 * @returns {Function} what runs it and takes itself away
 */
const onceWrapper = (emitter, type, listener) => {
	let isFired = false;
	const wrapper = (/** @type {unknown[]} */ ...args) => {
		if (isFired) return undefined;
		emitter.removeListener(type, wrapper);
		isFired = true;
		return listener.apply(emitter, args);
	};
	wrapper.listener = listener;
	return wrapper;
};

/**
 * @param {EventEmitter} emitter an emitter
 * @param {string | symbol} type an event
 * @param {boolean} isUnwrapped whether those of `once` are given as they were added
 * @returns {Function[]} its listeners
 */
const listenersOf = (emitter, type, isUnwrapped) => {
	const events = emitter._events;
	const found = events === undefined ? undefined : events[type];
	if (found === undefined) return [];
	const list = typeof found === "function" ? [found] : [...found];
	return isUnwrapped ? list.map((item) => item.listener || item) : list;
};

const methods = {
	setMaxListeners(count) {
		if (typeof count !== "number" || count < 0 || Number.isNaN(count)) {
			throw outOfRange("setMaxListeners", ">= 0", count);
		}
		this._maxListeners = count;
		return this;
	},
	getMaxListeners() {
		return maximumOf(this);
	},
	emit(type, ...args) {
		const events = this._events;
		if (type === "error") {
			if (events !== undefined && events[ERROR_MONITOR] !== undefined) {
				this.emit(ERROR_MONITOR, ...args);
			}
			if (events === undefined || events.error === undefined) {
				const [error] = args;
				if (error instanceof Error) throw error;
				let shown;
				try {
					shown = require("./util").inspect(error);
				} catch (_err) {
					shown = error;
				}
				const unhandled = makeError(
					Error,
					"ERR_UNHANDLED_ERROR",
					`Unhandled error. (${shown})`
				);
				unhandled.context = error;
				throw unhandled;
			}
		}
		if (events === undefined) return false;
		const handler = events[type];
		if (handler === undefined) return false;
		if (typeof handler === "function") {
			Reflect.apply(handler, this, args);
			return true;
		}
		// A copy: a listener may add others, or take itself away.
		const listeners = [...handler];
		for (let i = 0; i < listeners.length; i++) {
			Reflect.apply(listeners[i], this, args);
		}
		return true;
	},
	addListener(type, listener) {
		return addListener(this, type, listener, false);
	},
	on(type, listener) {
		return addListener(this, type, listener, false);
	},
	prependListener(type, listener) {
		return addListener(this, type, listener, true);
	},
	once(type, listener) {
		checkFunction(listener, "listener");
		return this.on(type, onceWrapper(this, type, listener));
	},
	prependOnceListener(type, listener) {
		checkFunction(listener, "listener");
		return this.prependListener(type, onceWrapper(this, type, listener));
	},
	removeListener(type, listener) {
		checkFunction(listener, "listener");
		const events = this._events;
		const list = events === undefined ? undefined : events[type];
		if (list === undefined) return this;
		if (list === listener || list.listener === listener) {
			this._eventsCount--;
			if (this._eventsCount === 0) this._events = Object.create(null);
			else delete events[type];
			if (events.removeListener) {
				this.emit("removeListener", type, list.listener || listener);
			}
			return this;
		}
		if (typeof list === "function") return this;
		let at = list.length - 1;
		while (at >= 0 && list[at] !== listener && list[at].listener !== listener) {
			at--;
		}
		if (at < 0) return this;
		list.splice(at, 1);
		if (list.length === 1) [events[type]] = list;
		if (events.removeListener !== undefined) {
			this.emit("removeListener", type, listener);
		}
		return this;
	},
	off(type, listener) {
		return this.removeListener(type, listener);
	},
	removeAllListeners(type) {
		const events = this._events;
		if (events === undefined) return this;
		if (events.removeListener === undefined) {
			if (arguments.length === 0) {
				this._events = Object.create(null);
				this._eventsCount = 0;
			} else if (events[type] !== undefined) {
				if (--this._eventsCount === 0) this._events = Object.create(null);
				else delete events[type];
			}
			return this;
		}
		if (arguments.length === 0) {
			for (const key of Reflect.ownKeys(events)) {
				if (key !== "removeListener") this.removeAllListeners(key);
			}
			this.removeAllListeners("removeListener");
			this._events = Object.create(null);
			this._eventsCount = 0;
			return this;
		}
		for (const listener of listenersOf(this, type, false).reverse()) {
			this.removeListener(type, listener);
		}
		return this;
	},
	listeners(type) {
		return listenersOf(this, type, true);
	},
	rawListeners(type) {
		return listenersOf(this, type, false);
	},
	listenerCount(type, listener) {
		const list = listenersOf(this, type, false);
		return listener === undefined || listener === null
			? list.length
			: list.filter((item) => item === listener || item.listener === listener)
					.length;
	},
	eventNames() {
		return this._eventsCount > 0 ? Reflect.ownKeys(this._events) : [];
	}
};
EventEmitter.prototype._events = undefined;
EventEmitter.prototype._eventsCount = 0;
EventEmitter.prototype._maxListeners = undefined;
// `on` and `addListener` are one function there, as are `off` and `removeListener`.
methods.on = methods.addListener;
methods.off = methods.removeListener;
for (const name of Object.keys(methods)) {
	EventEmitter.prototype[name] = methods[name];
}

/**
 * @param {EventEmitter | EventTarget} emitter an emitter, or a target of the web's events
 * @param {string | symbol} type an event
 * @param {Function} listener what runs then
 * @returns {() => void} takes the listener back
 */
const listen = (emitter, type, listener) => {
	if (typeof emitter.on === "function") {
		emitter.on(type, listener);
		return () => {
			emitter.removeListener(type, listener);
		};
	}
	emitter.addEventListener(type, listener);
	return () => {
		emitter.removeEventListener(type, listener);
	};
};

/**
 * @param {EventEmitter | EventTarget} emitter an emitter
 * @param {string | symbol} type an event
 * @param {{ signal?: AbortSignal }=} options what gives it up
 * @returns {Promise<unknown[]>} what the event is next emitted with
 */
const once = (emitter, type, options = {}) => {
	const { signal } = options || {};
	return new Promise((resolve, reject) => {
		if (signal && signal.aborted) {
			reject(abortError(signal.reason));
			return;
		}
		/** @type {(() => void)[]} */
		const undo = [];
		const settle = (/** @type {() => void} */ run) => {
			for (const back of undo) back();
			run();
		};
		undo.push(
			listen(emitter, type, (/** @type {unknown[]} */ ...args) => {
				settle(() => resolve(args));
			})
		);
		if (type !== "error" && typeof emitter.on === "function") {
			undo.push(
				listen(emitter, "error", (/** @type {unknown} */ error) => {
					settle(() => reject(error));
				})
			);
		}
		if (signal) {
			undo.push(
				listen(signal, "abort", () => {
					settle(() => reject(abortError(signal.reason)));
				})
			);
		}
	});
};

/**
 * @param {EventEmitter | EventTarget} emitter an emitter
 * @param {string | symbol} type an event
 * @param {{ signal?: AbortSignal, close?: string[], isFirstAlone?: boolean }=} options what ends it
 * @returns {AsyncIterableIterator<unknown>} what each of those events is emitted with
 */
const on = (emitter, type, options = {}) => {
	const { close = [], isFirstAlone = false, signal } = options || {};
	if (signal && signal.aborted) throw abortError(signal.reason);
	/** @type {unknown[]} */
	const events = [];
	/** @type {{ resolve: (result: object) => void, reject: (error: unknown) => void }[]} */
	const waiting = [];
	/** @type {(() => void)[]} */
	const undo = [];
	/** @type {{ error: unknown } | undefined} */
	let failure;
	let isDone = false;
	const finish = () => {
		for (const back of undo) back();
		undo.length = 0;
		isDone = true;
		for (const { resolve } of waiting.splice(0)) {
			resolve({ value: undefined, done: true });
		}
		return Promise.resolve({ value: undefined, done: true });
	};
	const fail = (/** @type {unknown} */ error) => {
		const first = waiting.shift();
		if (first === undefined) failure = { error };
		else first.reject(error);
		finish();
	};
	const iterator = {
		next() {
			if (events.length > 0) {
				return Promise.resolve({ value: events.shift(), done: false });
			}
			if (failure !== undefined) {
				const { error } = failure;
				failure = undefined;
				return Promise.reject(error);
			}
			if (isDone) return finish();
			return new Promise((resolve, reject) => {
				waiting.push({ resolve, reject });
			});
		},
		return: finish,
		throw(/** @type {unknown} */ error) {
			fail(error);
			return Promise.resolve({ value: undefined, done: true });
		},
		[Symbol.asyncIterator]() {
			return this;
		}
	};
	undo.push(
		listen(emitter, type, (/** @type {unknown[]} */ ...args) => {
			const value = isFirstAlone ? args[0] : args;
			const first = waiting.shift();
			if (first === undefined) events.push(value);
			else first.resolve({ value, done: false });
		})
	);
	if (type !== "error" && typeof emitter.on === "function") {
		undo.push(listen(emitter, "error", fail));
	}
	for (const name of close) undo.push(listen(emitter, name, finish));
	if (signal) {
		undo.push(
			listen(signal, "abort", () => {
				fail(abortError(signal.reason));
			})
		);
	}
	return iterator;
};

EventEmitter.init = function () {
	if (
		this._events === undefined ||
		this._events === Object.getPrototypeOf(this)._events
	) {
		this._events = Object.create(null);
		this._eventsCount = 0;
	}
	this._maxListeners = this._maxListeners || undefined;
};
EventEmitter.EventEmitter = EventEmitter;
EventEmitter.once = once;
EventEmitter.on = on;
EventEmitter.errorMonitor = ERROR_MONITOR;
EventEmitter.captureRejectionSymbol = REJECTION;
EventEmitter.captureRejections = false;
EventEmitter.getEventListeners = (emitter, type) => emitter.listeners(type);
EventEmitter.getMaxListeners = (emitter) => maximumOf(emitter);
EventEmitter.listenerCount = (emitter, type) => emitter.listenerCount(type);
EventEmitter.setMaxListeners = (count = 10, ...emitters) => {
	if (emitters.length === 0) defaultMaximum = count;
	for (const emitter of emitters) emitter.setMaxListeners(count);
};
Object.defineProperty(EventEmitter, "defaultMaxListeners", {
	get: () => defaultMaximum,
	set(count) {
		if (typeof count !== "number" || count < 0 || Number.isNaN(count)) {
			throw outOfRange("defaultMaxListeners", ">= 0", count);
		}
		defaultMaximum = count;
	},
	enumerable: true
});

module.exports = EventEmitter;
