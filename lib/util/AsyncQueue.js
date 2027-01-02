/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { AsyncSeriesHook, SyncHook } = require("tapable");
const { makeWebpackError } = require("../errors/HookWebpackError");
const ArrayQueue = require("./ArrayQueue");
const memoize = require("./memoize");
const { nextTick } = require("./nodeApi");

/** @import WebpackError from "../errors/WebpackError.js" */

const getQueueStoppedError = memoize(() =>
	require("../errors/QueueStoppedError")
);
const getQueueItemNotStartedError = memoize(() =>
	require("../errors/QueueItemNotStartedError")
);

const QUEUED_STATE = 0;
const PROCESSING_STATE = 1;
const DONE_STATE = 2;

let inHandleResult = 0;

/** @returns {void} */
const noop = () => {};

/**
 * Defines the callback callback.
 * @template T
 * @callback Callback
 * @param {(WebpackError | null)=} err
 * @param {(T | null)=} result
 * @returns {void}
 */

/**
 * Represents AsyncQueueEntry.
 * @template T
 * @template K
 * @template R
 */
class AsyncQueueEntry {
	/**
	 * Creates an instance of AsyncQueueEntry.
	 * @param {T} item the item
	 * @param {Callback<R>} callback the callback
	 */
	constructor(item, callback) {
		/** @type {T} */
		this.item = item;
		/** @type {typeof QUEUED_STATE | typeof PROCESSING_STATE | typeof DONE_STATE} */
		this.state = QUEUED_STATE;
		/** @type {Callback<R> | undefined} */
		this.callback = callback;
		/** @type {Callback<R>[] | undefined} */
		this.callbacks = undefined;
		/** @type {R | null | undefined} */
		this.result = undefined;
		/** @type {WebpackError | null | undefined} */
		this.error = undefined;
	}
}

/**
 * Defines the get key type used by this module.
 * @template T, K
 * @typedef {(item: T) => K} getKey
 */

/**
 * Defines the processor type used by this module.
 * @template T, R
 * @typedef {(item: T, callback: Callback<R>) => void} Processor
 */

/**
 * What one queue of a parent tree reads of another, whatever items each holds.
 * @typedef {object} AsyncQueueTreeNode
 * @property {number} _activeTasks
 * @property {number} _parallelism
 * @property {boolean} _willEnsureProcessing
 * @property {boolean} _needProcessing
 * @property {AsyncQueueTreeNode[] | undefined} _children
 * @property {AsyncQueueTreeNode} _root
 * @property {{ length: number }} _queued
 * @property {() => void} _ensureProcessing
 * @property {() => boolean} _startQueued
 */

/**
 * Represents AsyncQueue.
 * @template T
 * @template K
 * @template R
 */
class AsyncQueue {
	/**
	 * Creates an instance of AsyncQueue.
	 * @param {object} options options object
	 * @param {string=} options.name name of the queue
	 * @param {number=} options.parallelism how many items should be processed at once
	 * @param {string=} options.context context of execution
	 * @param {AsyncQueueTreeNode=} options.parent parent queue, which will have priority over this queue and with shared parallelism
	 * @param {getKey<T, K>=} options.getKey extract key from item
	 * @param {Processor<T, R>} options.processor async function to process items
	 */
	constructor({
		name,
		context = "normal",
		parallelism = 1,
		parent,
		processor,
		getKey
	}) {
		/** @type {string | undefined} */
		this._name = name;
		/** @type {string} */
		this._context = context;
		/** @type {number} */
		this._parallelism = parallelism;
		/** @type {Processor<T, R>} */
		this._processor = processor;
		/** @type {getKey<T, K>} */
		this._getKey =
			getKey ||
			/** @type {getKey<T, K>} */ ((item) => /** @type {T & K} */ (item));
		/** @type {Map<K, AsyncQueueEntry<T, K, R>>} */
		this._entries = new Map();
		/** @type {AsyncQueueEntry<T, K, R> | undefined} */
		this._doneEntry = undefined;
		/** @type {ArrayQueue<AsyncQueueEntry<T, K, R>>} */
		this._queued = new ArrayQueue();
		/** @type {AsyncQueueTreeNode[] | undefined} */
		this._children = undefined;
		/** @type {number} */
		this._activeTasks = 0;
		/** @type {boolean} */
		this._willEnsureProcessing = false;
		/** @type {boolean} */
		this._needProcessing = false;
		/** @type {boolean} */
		this._stopped = false;
		/** @type {AsyncQueueTreeNode} */
		this._root = parent ? parent._root : this;
		if (parent) {
			if (this._root._children === undefined) {
				this._root._children = [this];
			} else {
				this._root._children.push(this);
			}
		}

		this.hooks = {
			/** @type {AsyncSeriesHook<[T]>} */
			beforeAdd: new AsyncSeriesHook(["item"]),
			/** @type {SyncHook<[T]>} */
			added: new SyncHook(["item"]),
			/** @type {AsyncSeriesHook<[T]>} */
			beforeStart: new AsyncSeriesHook(["item"]),
			/** @type {SyncHook<[T]>} */
			started: new SyncHook(["item"]),
			/** @type {SyncHook<[T, WebpackError | null | undefined, R | null | undefined]>} */
			result: new SyncHook(["item", "error", "result"])
		};

		this._ensureProcessing = this._ensureProcessing.bind(this);
	}

	/**
	 * Returns context of execution.
	 * @returns {string} context of execution
	 */
	getContext() {
		return this._context;
	}

	/**
	 * Updates context using the provided value.
	 * @param {string} value context of execution
	 */
	setContext(value) {
		this._context = value;
	}

	/**
	 * Processes the provided item.
	 * @param {T} item an item
	 * @param {Callback<R>} callback callback function
	 * @returns {void}
	 */
	add(item, callback) {
		if (this._stopped) return callback(new (getQueueStoppedError())());
		// skip async hook dispatch when unused - this runs per module × queue
		if (!this.hooks.beforeAdd.isUsed()) {
			this._add(item, callback);
			return;
		}
		this.hooks.beforeAdd.callAsync(item, (err) => {
			if (err) {
				callback(
					makeWebpackError(err, `AsyncQueue(${this._name}).hooks.beforeAdd`)
				);
				return;
			}
			this._add(item, callback);
		});
	}

	/**
	 * Processes the provided item, after the beforeAdd hook.
	 * @param {T} item an item
	 * @param {Callback<R>} callback callback function
	 * @returns {void}
	 */
	_add(item, callback) {
		const key = this._getKey(item);
		const entry = this._entries.get(key);
		if (entry !== undefined) {
			if (entry.state === DONE_STATE) {
				if (inHandleResult++ > 3) {
					nextTick(() => callback(entry.error, entry.result));
				} else {
					callback(entry.error, entry.result);
				}
				inHandleResult--;
			} else if (entry.callbacks === undefined) {
				entry.callbacks = [callback];
			} else {
				entry.callbacks.push(callback);
			}
			return;
		}
		/** @type {AsyncQueueEntry<T, K, R>} */
		const newEntry = new AsyncQueueEntry(item, callback);
		if (this._stopped) {
			this.hooks.added.call(item);
			this._root._activeTasks++;
			nextTick(() =>
				this._handleResult(newEntry, new (getQueueStoppedError())())
			);
		} else {
			this._entries.set(key, newEntry);
			this._queued.enqueue(newEntry);
			const root = this._root;
			root._needProcessing = true;
			if (!root._willEnsureProcessing) {
				root._willEnsureProcessing = true;
				setImmediate(root._ensureProcessing);
			}
			this.hooks.added.call(item);
		}
	}

	/**
	 * Records an item as processed, without a result, unless the queue has it already.
	 * Incremental rebuilds use it for modules kept from the previous build.
	 * @param {T} item an item
	 * @returns {void}
	 */
	_setDone(item) {
		const key = this._getKey(item);
		if (this._entries.has(key)) return;
		let entry = this._doneEntry;
		if (entry === undefined) {
			entry = new AsyncQueueEntry(item, noop);
			entry.state = DONE_STATE;
			entry.callback = undefined;
			entry.error = null;
			this._doneEntry = entry;
		}
		// nothing writes to a done entry, nor reads its item: one serves every item
		this._entries.set(key, entry);
	}

	/**
	 * Processes the provided item.
	 * @param {T} item an item
	 * @returns {void}
	 */
	invalidate(item) {
		const key = this._getKey(item);
		const entry = this._entries.get(key);
		// nothing queued for this item in the current run (e.g. incremental rebuild
		// against a persisted graph) - nothing to invalidate
		if (entry === undefined) return;
		this._entries.delete(key);
		if (entry.state === QUEUED_STATE) {
			this._queued.delete(entry);
		}
	}

	/**
	 * Waits for an already started item
	 * @param {T} item an item
	 * @param {Callback<R>} callback callback function
	 * @returns {void}
	 */
	waitFor(item, callback) {
		const key = this._getKey(item);
		const entry = this._entries.get(key);
		if (entry === undefined) {
			return callback(new (getQueueItemNotStartedError())());
		}
		if (entry.state === DONE_STATE) {
			nextTick(() => callback(entry.error, entry.result));
		} else if (entry.callbacks === undefined) {
			entry.callbacks = [callback];
		} else {
			entry.callbacks.push(callback);
		}
	}

	/**
	 * Describes how this stop operation behaves.
	 * @returns {void}
	 */
	stop() {
		this._stopped = true;
		const queue = this._queued;
		this._queued = new ArrayQueue();
		const root = this._root;
		for (const entry of queue) {
			this._entries.delete(
				this._getKey(/** @type {AsyncQueueEntry<T, K, R>} */ (entry).item)
			);
			root._activeTasks++;
			this._handleResult(
				/** @type {AsyncQueueEntry<T, K, R>} */ (entry),
				new (getQueueStoppedError())()
			);
		}
	}

	/**
	 * Increase parallelism.
	 * @returns {void}
	 */
	increaseParallelism() {
		const root = this._root;
		root._parallelism++;
		/* istanbul ignore next */
		if (!root._willEnsureProcessing && root._needProcessing) {
			root._willEnsureProcessing = true;
			setImmediate(root._ensureProcessing);
		}
	}

	/**
	 * Decrease parallelism.
	 * @returns {void}
	 */
	decreaseParallelism() {
		const root = this._root;
		root._parallelism--;
	}

	/**
	 * Checks whether this async queue is processing.
	 * @param {T} item an item
	 * @returns {boolean} true, if the item is currently being processed
	 */
	isProcessing(item) {
		const key = this._getKey(item);
		const entry = this._entries.get(key);
		return entry !== undefined && entry.state === PROCESSING_STATE;
	}

	/**
	 * Checks whether this async queue is queued.
	 * @param {T} item an item
	 * @returns {boolean} true, if the item is currently queued
	 */
	isQueued(item) {
		const key = this._getKey(item);
		const entry = this._entries.get(key);
		return entry !== undefined && entry.state === QUEUED_STATE;
	}

	/**
	 * Checks whether this async queue is done.
	 * @param {T} item an item
	 * @returns {boolean} true, if the item is currently queued
	 */
	isDone(item) {
		const key = this._getKey(item);
		const entry = this._entries.get(key);
		return entry !== undefined && entry.state === DONE_STATE;
	}

	/**
	 * Describes how this ensure processing operation behaves.
	 * @returns {void}
	 */
	_ensureProcessing() {
		while (this._activeTasks < this._parallelism) {
			const entry = this._queued.dequeue();
			if (entry === undefined) break;
			this._activeTasks++;
			entry.state = PROCESSING_STATE;
			this._startProcessing(entry);
		}
		this._willEnsureProcessing = false;
		if (this._queued.length > 0) return;
		if (this._children !== undefined) {
			for (const child of this._children) {
				while (this._activeTasks < this._parallelism) {
					if (!child._startQueued()) break;
				}
				if (child._queued.length > 0) return;
			}
		}
		if (!this._willEnsureProcessing) this._needProcessing = false;
	}

	/**
	 * Starts this queue's next queued entry on its root's parallelism.
	 * @returns {boolean} false when nothing was queued
	 */
	_startQueued() {
		const entry = this._queued.dequeue();
		if (entry === undefined) return false;
		this._root._activeTasks++;
		entry.state = PROCESSING_STATE;
		this._startProcessing(entry);
		return true;
	}

	/**
	 * Processes the provided entry.
	 * @param {AsyncQueueEntry<T, K, R>} entry the entry
	 * @returns {void}
	 */
	_startProcessing(entry) {
		// skip async hook dispatch when unused - this runs per module × queue
		if (!this.hooks.beforeStart.isUsed()) {
			this._startProcessing2(entry);
			return;
		}
		this.hooks.beforeStart.callAsync(entry.item, (err) => {
			if (err) {
				this._handleResult(
					entry,
					makeWebpackError(err, `AsyncQueue(${this._name}).hooks.beforeStart`)
				);
				return;
			}
			this._startProcessing2(entry);
		});
	}

	/**
	 * Processes the provided entry, after the beforeStart hook.
	 * @param {AsyncQueueEntry<T, K, R>} entry the entry
	 * @returns {void}
	 */
	_startProcessing2(entry) {
		let inCallback = false;
		try {
			this._processor(entry.item, (e, r) => {
				inCallback = true;
				this._handleResult(entry, e, r);
			});
		} catch (err) {
			if (inCallback) throw err;
			this._handleResult(entry, /** @type {WebpackError} */ (err), null);
		}
		this.hooks.started.call(entry.item);
	}

	/**
	 * Processes the provided entry.
	 * @param {AsyncQueueEntry<T, K, R>} entry the entry
	 * @param {(WebpackError | null)=} err error, if any
	 * @param {(R | null)=} result result, if any
	 * @returns {void}
	 */
	_handleResult(entry, err, result) {
		// skip async hook dispatch when unused - this runs per module × queue
		if (!this.hooks.result.isUsed()) {
			this._handleResult2(entry, err, result);
			return;
		}
		this.hooks.result.callAsync(entry.item, err, result, (hookError) => {
			this._handleResult2(
				entry,
				hookError
					? makeWebpackError(
							hookError,
							`AsyncQueue(${this._name}).hooks.result`
						)
					: err,
				result
			);
		});
	}

	/**
	 * Finalizes the provided entry, after the result hook.
	 * @param {AsyncQueueEntry<T, K, R>} entry the entry
	 * @param {(WebpackError | null)=} error error, if any
	 * @param {(R | null)=} result result, if any
	 * @returns {void}
	 */
	_handleResult2(entry, error, result) {
		const callback = /** @type {Callback<R>} */ (entry.callback);
		const callbacks = entry.callbacks;
		entry.state = DONE_STATE;
		entry.callback = undefined;
		entry.callbacks = undefined;
		entry.result = result;
		entry.error = error;

		const root = this._root;
		root._activeTasks--;
		if (!root._willEnsureProcessing && root._needProcessing) {
			root._willEnsureProcessing = true;
			setImmediate(root._ensureProcessing);
		}

		if (inHandleResult++ > 3) {
			nextTick(() => {
				callback(error, result);
				if (callbacks !== undefined) {
					for (const callback of callbacks) {
						callback(error, result);
					}
				}
			});
		} else {
			callback(error, result);
			if (callbacks !== undefined) {
				for (const callback of callbacks) {
					callback(error, result);
				}
			}
		}
		inHandleResult--;
	}

	clear() {
		this._entries.clear();
		this._queued.clear();
		this._activeTasks = 0;
		this._willEnsureProcessing = false;
		this._needProcessing = false;
		this._stopped = false;
	}
}

module.exports = AsyncQueue;
