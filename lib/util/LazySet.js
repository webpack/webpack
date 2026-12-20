/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("./makeSerializable");

/** @import { SetIterator } from "typescript-iterable" */
/** @import { ObjectSerializerContext, ObjectDeserializerContext } from "../serialization/ObjectMiddleware.js" */

/**
 * Merges every queued iterable directly into the concrete backing set.
 * @template T
 * @param {Set<T>} targetSet set where items should be added
 * @param {Set<Iterable<T>>} toMerge iterables to be merged
 * @returns {void}
 */
const merge = (targetSet, toMerge) => {
	for (const set of toMerge) {
		for (const item of set) {
			targetSet.add(item);
		}
	}
};

/**
 * Like Set but with an addAll method to eventually add items from another iterable.
 * Access methods make sure that all delayed operations are executed.
 * Iteration methods deopts to normal Set performance until clear is called again (because of the chance of modifications during iteration).
 * @template T
 */
class LazySet {
	/**
	 * Seeds the set with an optional iterable while preparing the internal queue
	 * for deferred merges.
	 * @param {Iterable<T>=} iterable init iterable
	 */
	constructor(iterable) {
		/** @type {Set<T> | undefined} */
		this._set = iterable === undefined ? undefined : new Set(iterable);
		// The queue stays undefined until something is actually queued: most
		// lazy sets never merge, and a build creates thousands of them.
		/** @type {Set<Iterable<T>> | undefined} */
		this._toMerge = undefined;
		/** @type {boolean} */
		this._needMerge = false;
		/** @type {boolean} */
		this._deopt = false;
	}

	/**
	 * @returns {Set<T>} the backing set, shared with any live iterators
	 */
	_getSet() {
		return this._set || (this._set = new Set());
	}

	/**
	 * Materializes all deferred additions into the backing set.
	 */
	_merge() {
		const toMerge = this._toMerge;
		if (toMerge !== undefined) {
			merge(this._getSet(), toMerge);
			toMerge.clear();
		}
		this._needMerge = false;
	}

	/**
	 * Reports whether the set is empty without forcing a full merge.
	 * @returns {boolean} true when no items have been stored or queued
	 */
	_isEmpty() {
		return (
			(this._set === undefined || this._set.size === 0) &&
			(this._toMerge === undefined || this._toMerge.size === 0)
		);
	}

	/**
	 * Returns the number of items after applying any deferred merges.
	 * @returns {number} number of items in the set
	 */
	get size() {
		if (this._needMerge) this._merge();
		return this._set === undefined ? 0 : this._set.size;
	}

	/**
	 * Adds a single item immediately to the concrete backing set.
	 * @param {T} item an item
	 * @returns {LazySet<T>} itself
	 */
	add(item) {
		this._getSet().add(item);
		return this;
	}

	/**
	 * Queues another iterable or lazy set for later merging so large bulk adds
	 * can stay cheap until the set is read. A lazy set is queued by what it holds
	 * now, so later additions to it are not seen.
	 * @param {Iterable<T> | LazySet<T>} iterable a immutable iterable or another immutable LazySet which will eventually be merged into the Set
	 * @returns {LazySet<T>} itself
	 */
	addAll(iterable) {
		if (this._deopt) {
			const _set = this._getSet();
			for (const item of iterable) {
				_set.add(item);
			}
			return this;
		}
		if (iterable instanceof LazySet && iterable._isEmpty()) return this;
		const toMerge = this._toMerge || (this._toMerge = new Set());
		if (iterable instanceof LazySet) {
			// Queue what the lazy set holds, so a build does not keep every one alive
			if (iterable._set !== undefined && iterable._set.size > 0) {
				toMerge.add(iterable._set);
			}
			if (iterable._toMerge !== undefined) {
				for (const set of iterable._toMerge) {
					toMerge.add(set);
				}
			}
		} else {
			toMerge.add(iterable);
		}
		this._needMerge = true;
		if (toMerge.size > 100000) this._merge();
		return this;
	}

	/**
	 * Removes all items and clears the deferred merge queue.
	 */
	clear() {
		if (this._set !== undefined) this._set.clear();
		if (this._toMerge !== undefined) this._toMerge.clear();
		this._needMerge = false;
		this._deopt = false;
	}

	/**
	 * Deletes an item after first materializing any deferred additions that may
	 * contain it.
	 * @param {T} value an item
	 * @returns {boolean} true, if the value was in the Set before
	 */
	delete(value) {
		if (this._needMerge) this._merge();
		return this._set !== undefined && this._set.delete(value);
	}

	/**
	 * Returns the set's entry iterator and permanently switches future
	 * operations to eager merge mode to preserve iterator correctness.
	 * @returns {SetIterator<[T, T]>} entries
	 */
	entries() {
		this._deopt = true;
		if (this._needMerge) this._merge();
		return this._getSet().entries();
	}

	/**
	 * Iterates over every item after forcing pending merges and switching to
	 * eager mode for correctness during iteration.
	 * @template K
	 * @param {(value: T, value2: T, set: Set<T>) => void} callbackFn function called for each entry
	 * @param {K} thisArg this argument for the callbackFn
	 * @returns {void}
	 */
	forEach(callbackFn, thisArg) {
		this._deopt = true;
		if (this._needMerge) this._merge();
		// eslint-disable-next-line unicorn/no-array-method-this-argument, unicorn/no-for-each
		this._getSet().forEach(callbackFn, thisArg);
	}

	/**
	 * Checks whether an item is present after applying any deferred merges.
	 * @param {T} item an item
	 * @returns {boolean} true, when the item is in the Set
	 */
	has(item) {
		if (this._needMerge) this._merge();
		return this._set !== undefined && this._set.has(item);
	}

	/**
	 * Returns the key iterator, eagerly materializing pending merges first.
	 * @returns {SetIterator<T>} keys
	 */
	keys() {
		this._deopt = true;
		if (this._needMerge) this._merge();
		return this._getSet().keys();
	}

	/**
	 * Returns the value iterator, eagerly materializing pending merges first.
	 * @returns {SetIterator<T>} values
	 */
	values() {
		this._deopt = true;
		if (this._needMerge) this._merge();
		return this._getSet().values();
	}

	/**
	 * Returns the default iterator over values after forcing pending merges.
	 * @returns {SetIterator<T>} iterable iterator
	 */
	[Symbol.iterator]() {
		this._deopt = true;
		if (this._needMerge) this._merge();
		return this._getSet()[Symbol.iterator]();
	}

	/* istanbul ignore next */
	get [Symbol.toStringTag]() {
		return "LazySet";
	}

	/**
	 * Serializes the fully materialized set contents into webpack's object
	 * serialization stream.
	 * @param {ObjectSerializerContext<(number | T)[]>} context context
	 */
	serialize({ write }) {
		if (this._needMerge) this._merge();
		const set = this._set;
		write(set === undefined ? 0 : set.size);
		if (set !== undefined) {
			for (const item of set) write(item);
		}
	}

	/**
	 * Restores a `LazySet` from serialized item data.
	 * @template T
	 * @param {ObjectDeserializerContext<(number | T)[]>} context context
	 * @returns {LazySet<T>} lazy set
	 */
	static deserialize({ read }) {
		const count = /** @type {number} */ (read());
		/** @type {T[]} */
		const items = [];
		for (let i = 0; i < count; i++) {
			items.push(/** @type {T} */ (read()));
		}
		return new LazySet(items);
	}
}

makeSerializable(LazySet, "webpack/lib/util/LazySet");

module.exports = LazySet;
