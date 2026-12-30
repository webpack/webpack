/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The events of the web: `EventTarget`, `Event`, `AbortController`,
 * `AbortSignal` and `DOMException`.
 */

const { checkFunction, makeError, wrongType } = require("./errors");

/** @type {[string, string][]} */
const NAMES = [
	["INDEX_SIZE_ERR", "IndexSizeError"],
	["DOMSTRING_SIZE_ERR", ""],
	["HIERARCHY_REQUEST_ERR", "HierarchyRequestError"],
	["WRONG_DOCUMENT_ERR", "WrongDocumentError"],
	["INVALID_CHARACTER_ERR", "InvalidCharacterError"],
	["NO_DATA_ALLOWED_ERR", ""],
	["NO_MODIFICATION_ALLOWED_ERR", "NoModificationAllowedError"],
	["NOT_FOUND_ERR", "NotFoundError"],
	["NOT_SUPPORTED_ERR", "NotSupportedError"],
	["INUSE_ATTRIBUTE_ERR", "InUseAttributeError"],
	["INVALID_STATE_ERR", "InvalidStateError"],
	["SYNTAX_ERR", "SyntaxError"],
	["INVALID_MODIFICATION_ERR", "InvalidModificationError"],
	["NAMESPACE_ERR", "NamespaceError"],
	["INVALID_ACCESS_ERR", "InvalidAccessError"],
	["VALIDATION_ERR", ""],
	["TYPE_MISMATCH_ERR", "TypeMismatchError"],
	["SECURITY_ERR", "SecurityError"],
	["NETWORK_ERR", "NetworkError"],
	["ABORT_ERR", "AbortError"],
	["URL_MISMATCH_ERR", "URLMismatchError"],
	["QUOTA_EXCEEDED_ERR", "QuotaExceededError"],
	["TIMEOUT_ERR", "TimeoutError"],
	["INVALID_NODE_TYPE_ERR", "InvalidNodeTypeError"],
	["DATA_CLONE_ERR", "DataCloneError"]
];

const define = (/** @type {object} */ target, /** @type {object} */ values) => {
	for (const name of Reflect.ownKeys(values)) {
		Object.defineProperty(target, name, {
			value: values[name],
			configurable: true,
			enumerable: false,
			writable: true
		});
	}
};

class DOMException extends Error {
	/**
	 * @param {string=} message its message
	 * @param {string | { name?: string, cause?: unknown }=} options its name
	 */
	constructor(message = "", options = "Error") {
		super(message);
		const isObject = options !== null && typeof options === "object";
		const { name = "Error" } = isObject ? options : { name: options };
		define(this, { name: `${name}` });
		if (isObject && "cause" in options) define(this, { cause: options.cause });
	}

	get code() {
		return NAMES.findIndex(([, name]) => name !== "" && name === this.name) + 1;
	}

	get [Symbol.toStringTag]() {
		return "DOMException";
	}
}
for (const [i, [name]] of NAMES.entries()) {
	for (const owner of [DOMException, DOMException.prototype]) {
		Object.defineProperty(owner, name, { value: i + 1, enumerable: true });
	}
}

/**
 * What an event is while it is told.
 * @typedef {object} EventState
 * @property {EventTarget | null} target whose event it is
 * @property {boolean} isRunning whether its listeners run
 * @property {boolean} isStopped whether the listeners after this one do not run
 * @property {boolean} isPrevented whether what it stands for is not to be done
 */

/** @type {WeakMap<Event, EventState>} */
const states = new WeakMap();

class Event {
	/**
	 * @param {string} type what happens
	 * @param {{ cancelable?: boolean, bubbles?: boolean, composed?: boolean }=} options what it is like
	 */
	constructor(type, options = {}) {
		if (arguments.length === 0) {
			throw makeError(
				TypeError,
				"ERR_MISSING_ARGS",
				'The "type" argument must be specified'
			);
		}
		const { bubbles, cancelable, composed } = options || {};
		this.type = `${type}`;
		this.bubbles = !!bubbles;
		this.cancelable = !!cancelable;
		this.composed = !!composed;
		this.timeStamp = runtime.now();
		define(this, { cancelBubble: false });
		states.set(this, {
			target: null,
			isRunning: false,
			isStopped: false,
			isPrevented: false
		});
	}

	get target() {
		return states.get(this).target;
	}

	get srcElement() {
		return states.get(this).target;
	}

	get currentTarget() {
		const { isRunning, target } = states.get(this);
		return isRunning ? target : null;
	}

	get eventPhase() {
		return states.get(this).isRunning ? 2 : 0;
	}

	get defaultPrevented() {
		return states.get(this).isPrevented;
	}

	get returnValue() {
		return !states.get(this).isPrevented;
	}

	get isTrusted() {
		return false;
	}

	composedPath() {
		const { isRunning, target } = states.get(this);
		return isRunning ? [target] : [];
	}

	preventDefault() {
		if (this.cancelable) states.get(this).isPrevented = true;
	}

	stopPropagation() {
		this.cancelBubble = true;
	}

	stopImmediatePropagation() {
		states.get(this).isStopped = true;
	}

	get [Symbol.toStringTag]() {
		return "Event";
	}
}
for (const [i, name] of [
	"NONE",
	"CAPTURING_PHASE",
	"AT_TARGET",
	"BUBBLING_PHASE"
].entries()) {
	Object.defineProperty(Event, name, { value: i, enumerable: true });
}

class CustomEvent extends Event {
	constructor(type, options = {}) {
		super(type, options);
		const { detail = null } = options || {};
		define(this, { detail });
	}

	get [Symbol.toStringTag]() {
		return "CustomEvent";
	}
}

/**
 * @typedef {object} Listener
 * @property {Function | { handleEvent: Function }} run what runs
 * @property {boolean} isCapture whether it would run on the way down
 * @property {boolean} isOnce whether it runs once
 */

/** @type {WeakMap<EventTarget, Map<string, Listener[]>>} */
const listeners = new WeakMap();

const isCapture = (/** @type {boolean | object | undefined} */ options) =>
	options !== null && typeof options === "object"
		? !!options.capture
		: !!options;

class EventTarget {
	constructor() {
		listeners.set(this, new Map());
	}

	addEventListener(type, run, options) {
		const given =
			options !== null && typeof options === "object" ? options : {};
		if (run === undefined || run === null) return;
		if (typeof run !== "function" && typeof run !== "object") {
			throw wrongType("listener", ["function", "EventListener"], run);
		}
		if (given.signal && given.signal.aborted) return;
		const own = listeners.get(this);
		const list = own.get(`${type}`) || [];
		const capture = isCapture(options);
		if (list.some((item) => item.run === run && item.isCapture === capture)) {
			return;
		}
		// A new list: the one that runs stays as it was.
		own.set(`${type}`, [
			...list,
			{ run, isCapture: capture, isOnce: !!given.once }
		]);
		if (given.signal) {
			given.signal.addEventListener(
				"abort",
				() => {
					this.removeEventListener(type, run, options);
				},
				{ once: true }
			);
		}
	}

	removeEventListener(type, run, options) {
		const own = listeners.get(this);
		const capture = isCapture(options);
		own.set(
			`${type}`,
			(own.get(`${type}`) || []).filter(
				(item) => item.run !== run || item.isCapture !== capture
			)
		);
	}

	dispatchEvent(event) {
		if (!(event instanceof Event)) throw wrongType("event", "Event", event);
		const state = states.get(event);
		if (state.isRunning) {
			throw makeError(
				Error,
				"ERR_EVENT_RECURSION",
				`The event "${event.type}" is already being dispatched`
			);
		}
		state.target = this;
		state.isRunning = true;
		const own = listeners.get(this);
		for (const item of own.get(event.type) || []) {
			if (state.isStopped) break;
			// One before it may have taken it away.
			if (!own.get(event.type).includes(item)) continue;
			if (item.isOnce) {
				this.removeEventListener(event.type, item.run, item.isCapture);
			}
			try {
				if (typeof item.run === "function") {
					Reflect.apply(item.run, this, [event]);
				} else {
					item.run.handleEvent(event);
				}
			} catch (error) {
				require("./process").nextTick(() => {
					throw error;
				});
			}
		}
		state.isRunning = false;
		return !state.isPrevented;
	}

	get [Symbol.toStringTag]() {
		return "EventTarget";
	}
}

/**
 * Makes `on…`, a listener that is a property.
 * @param {object} prototype the prototype of a class of targets
 * @param {string} type the event
 * @returns {void}
 */
const defineHandler = (prototype, type) => {
	/** @type {WeakMap<EventTarget, { handler: Function | null, run: Function }>} */
	const handlers = new WeakMap();
	Object.defineProperty(prototype, `on${type}`, {
		get() {
			const known = handlers.get(this);
			return known === undefined ? null : known.handler;
		},
		set(value) {
			const handler = typeof value === "function" ? value : null;
			const known = handlers.get(this);
			if (known !== undefined) {
				known.handler = handler;
				return;
			}
			const own = {
				handler,
				run: (/** @type {Event} */ event) => {
					if (own.handler !== null) Reflect.apply(own.handler, this, [event]);
				}
			};
			handlers.set(this, own);
			this.addEventListener(type, own.run);
		},
		configurable: true,
		enumerable: true
	});
};

/**
 * @typedef {object} SignalState
 * @property {boolean} isAborted whether it was given up
 * @property {unknown} reason why
 * @property {AbortSignal[]} dependents the signals of `AbortSignal.any` it aborts
 */

const PRIVATE = Symbol("AbortSignal");

/** @type {WeakMap<AbortSignal, SignalState>} */
const signals = new WeakMap();

class AbortSignal extends EventTarget {
	constructor(key) {
		super();
		if (key !== PRIVATE) {
			throw makeError(
				TypeError,
				"ERR_ILLEGAL_CONSTRUCTOR",
				"Illegal constructor"
			);
		}
		signals.set(this, { isAborted: false, reason: undefined, dependents: [] });
	}

	get aborted() {
		return signals.get(this).isAborted;
	}

	get reason() {
		return signals.get(this).reason;
	}

	throwIfAborted() {
		const { isAborted, reason } = signals.get(this);
		if (isAborted) throw reason;
	}

	static abort(reason) {
		const signal = new AbortSignal(PRIVATE);
		abort(signal, reason);
		return signal;
	}

	static timeout(delay) {
		const signal = new AbortSignal(PRIVATE);
		setTimeout(() => {
			abort(
				signal,
				new DOMException(
					"The operation was aborted due to timeout",
					"TimeoutError"
				)
			);
		}, delay).unref();
		return signal;
	}

	static any(sources) {
		const signal = new AbortSignal(PRIVATE);
		for (const source of sources) {
			if (source.aborted) {
				abort(signal, source.reason);
				return signal;
			}
		}
		for (const source of sources) signals.get(source).dependents.push(signal);
		return signal;
	}

	get [Symbol.toStringTag]() {
		return "AbortSignal";
	}
}
defineHandler(AbortSignal.prototype, "abort");

/**
 * @param {AbortSignal} signal a signal
 * @param {unknown} reason why it is given up
 * @returns {void}
 */
const abort = (signal, reason) => {
	const state = signals.get(signal);
	if (state.isAborted) return;
	state.isAborted = true;
	state.reason =
		reason === undefined
			? new DOMException("This operation was aborted", "AbortError")
			: reason;
	const { dependents } = state;
	state.dependents = [];
	signal.dispatchEvent(new Event("abort"));
	for (const dependent of dependents) abort(dependent, state.reason);
};

/** @type {WeakMap<AbortController, AbortSignal>} */
const controlled = new WeakMap();

class AbortController {
	constructor() {
		controlled.set(this, new AbortSignal(PRIVATE));
	}

	get signal() {
		return controlled.get(this);
	}

	abort(reason) {
		abort(controlled.get(this), reason);
	}

	get [Symbol.toStringTag]() {
		return "AbortController";
	}
}

/**
 * @param {AbortSignal} signal a signal
 * @param {() => void} listener what runs once it is given up
 * @returns {Disposable} takes the listener back
 */
const addAbortListener = (signal, listener) => {
	checkFunction(listener, "listener");
	if (signal.aborted) queueMicrotask(() => listener());
	else signal.addEventListener("abort", listener, { once: true });
	return {
		[Symbol.dispose]() {
			signal.removeEventListener("abort", listener);
		}
	};
};

module.exports = {
	AbortController,
	AbortSignal,
	CustomEvent,
	DOMException,
	Event,
	EventTarget,
	addAbortListener,
	defineHandler
};
