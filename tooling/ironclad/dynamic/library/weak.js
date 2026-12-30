/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `WeakMap`, `WeakSet`, `WeakRef` and `FinalizationRegistry`. All of them hold
 * weak collections of the runtime, which the collector takes entries off once
 * nothing else reaches their keys: a `WeakRef` is one with a single key.
 */

// It puts the loop this file adds to in its place.
require("./promises");

const { defineConstructor, defineMethods } = require("./define");
const { TypeError, showPlain } = require("./errors");
const { checkCallable, defineTag } = require("./iterators");
const { addEntries, adderOf, checkNew, heldOf } = require("./maps");

const CLASS_WEAK_MAP = 56;
const CLASS_WEAK_SET = 57;
const CLASS_WEAK_REF = 58;
const CLASS_FINALIZATION_REGISTRY = 59;
const WEAK_MAP_PROTOTYPE = 176;
const WEAK_SET_PROTOTYPE = 177;
const WEAK_REF_PROTOTYPE = 178;
const FINALIZATION_REGISTRY_PROTOTYPE = 179;

// The program has not run yet, so this is the original.
const { keyFor } = runtime.GLOBAL_OBJECT().Symbol;

/**
 * `CanBeHeldWeakly`.
 * @param {unknown} value any value
 * @returns {boolean} whether it can be a weak collection's key
 */
const isWeakKey = (value) =>
	runtime.isObject(value) ||
	(typeof value === "symbol" && keyFor(value) === undefined);

/**
 * @param {unknown} value a key a weak collection is given
 * @param {string} where which one, for the message
 * @returns {void}
 */
const checkKey = (value, where) => {
	if (!isWeakKey(value)) throw new TypeError(`Invalid value used ${where}`);
};

/**
 * @returns {object} the prototype of a class of this file
 */
const newPrototype = () => runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);

const weakMapPrototype = newPrototype();
runtime.WEAK_MAP_PROTOTYPE(weakMapPrototype);

defineMethods(weakMapPrototype, {
	delete(key) {
		const held = heldOf(this, CLASS_WEAK_MAP, "WeakMap.prototype.delete");
		return isWeakKey(key) && runtime.deleteHeld(held, key);
	},
	get(key) {
		const map = heldOf(this, CLASS_WEAK_MAP, "WeakMap.prototype.get");
		if (!isWeakKey(key)) return undefined;
		const held = runtime.getHeld(map, key);
		return runtime.isHole(held) ? undefined : held;
	},
	getOrInsert(key, value) {
		const map = heldOf(this, CLASS_WEAK_MAP, "WeakMap.prototype.getOrInsert");
		checkKey(key, "as weak map key");
		const held = runtime.getHeld(map, key);
		if (!runtime.isHole(held)) return held;
		runtime.setHeld(map, key, value);
		return value;
	},
	getOrInsertComputed(key, callback) {
		const map = heldOf(
			this,
			CLASS_WEAK_MAP,
			"WeakMap.prototype.getOrInsertComputed"
		);
		checkKey(key, "as weak map key");
		checkCallable(callback);
		const held = runtime.getHeld(map, key);
		if (!runtime.isHole(held)) return held;
		const value = runtime.call(callback, undefined, key);
		runtime.setHeld(map, key, value);
		return value;
	},
	set(key, value) {
		const held = heldOf(this, CLASS_WEAK_MAP, "WeakMap.prototype.set");
		checkKey(key, "as weak map key");
		runtime.setHeld(held, key, value);
		return this;
	},
	has(key) {
		const held = heldOf(this, CLASS_WEAK_MAP, "WeakMap.prototype.has");
		return isWeakKey(key) && runtime.hasHeld(held, key);
	}
});
defineTag(weakMapPrototype, "WeakMap");

const weakMapSet = weakMapPrototype.set;

defineConstructor(
	"WeakMap",
	0,
	function (iterable) {
		checkNew(new.target, "WeakMap");
		const map = runtime.createFrom(
			new.target,
			WEAK_MAP_PROTOTYPE,
			CLASS_WEAK_MAP
		);
		const held = runtime.newCollection(true);
		runtime.setData(map, held);
		if (iterable !== undefined && iterable !== null) {
			addEntries(map, iterable, weakMapSet, (key, value) => {
				checkKey(key, "as weak map key");
				runtime.setHeld(held, key, value);
			});
		}
		return map;
	},
	weakMapPrototype
);

const weakSetPrototype = newPrototype();
runtime.WEAK_SET_PROTOTYPE(weakSetPrototype);

defineMethods(weakSetPrototype, {
	delete(key) {
		const held = heldOf(this, CLASS_WEAK_SET, "WeakSet.prototype.delete");
		return isWeakKey(key) && runtime.deleteHeld(held, key);
	},
	has(key) {
		const held = heldOf(this, CLASS_WEAK_SET, "WeakSet.prototype.has");
		return isWeakKey(key) && runtime.hasHeld(held, key);
	},
	add(key) {
		const held = heldOf(this, CLASS_WEAK_SET, "WeakSet.prototype.add");
		checkKey(key, "in weak set");
		runtime.setHeld(held, key, true);
		return this;
	}
});
defineTag(weakSetPrototype, "WeakSet");

defineConstructor(
	"WeakSet",
	0,
	function (iterable) {
		checkNew(new.target, "WeakSet");
		const set = runtime.createFrom(
			new.target,
			WEAK_SET_PROTOTYPE,
			CLASS_WEAK_SET
		);
		runtime.setData(set, runtime.newCollection(true));
		if (iterable !== undefined && iterable !== null) {
			const adder = adderOf(set, "add");
			for (const key of iterable) runtime.call(adder, set, key);
		}
		return set;
	},
	weakSetPrototype
);

// What a job made or read a `WeakRef` of stays until no job is left.
const kept = runtime.newCollection(false);

/**
 * @param {object | symbol} target what is held weakly
 * @returns {object} a weak collection of it alone
 */
const newWeak = (target) => {
	const held = runtime.newCollection(true);
	runtime.setHeld(held, target, true);
	return held;
};

/**
 * @param {object} held a weak collection of one key
 * @returns {object | symbol | undefined} the key, `undefined` once it was collected
 */
const readWeak = (held) => {
	const cursor = runtime.newCursor(held);
	return runtime.moveCursor(cursor) ? runtime.cursorKey(cursor) : undefined;
};

const weakRefPrototype = newPrototype();
runtime.WEAK_REF_PROTOTYPE(weakRefPrototype);

defineMethods(weakRefPrototype, {
	deref() {
		const target = readWeak(
			heldOf(this, CLASS_WEAK_REF, "WeakRef.prototype.deref")
		);
		if (target !== undefined) runtime.setHeld(kept, target, true);
		return target;
	}
});
defineTag(weakRefPrototype, "WeakRef");

defineConstructor(
	"WeakRef",
	1,
	function (target) {
		checkNew(new.target, "WeakRef");
		if (!isWeakKey(target)) {
			throw new TypeError("WeakRef: invalid target");
		}
		const reference = runtime.createFrom(
			new.target,
			WEAK_REF_PROTOTYPE,
			CLASS_WEAK_REF
		);
		runtime.setData(reference, newWeak(target));
		runtime.setHeld(kept, target, true);
		return reference;
	},
	weakRefPrototype
);

/**
 * What `register` adds to a registry.
 * @typedef {object} Cell
 * @property {object} target a weak collection of what is waited for
 * @property {unknown} held what the callback is given
 * @property {object | undefined} token a weak collection of what `unregister` takes
 */

const registryPrototype = newPrototype();
runtime.FINALIZATION_REGISTRY_PROTOTYPE(registryPrototype);

// The registries still reached, by the callback and the cells each one has.
const registries = runtime.newCollection(true);

/**
 * @param {Cell[]} cells a registry's cells
 * @param {(cell: Cell) => boolean} isKept whether one stays
 * @returns {boolean} whether one went
 */
const filterCells = (cells, isKept) => {
	let count = 0;
	for (let i = 0; i < cells.length; i++) {
		const cell = cells[i];
		if (isKept(cell)) cells[count++] = cell;
	}
	const isFewer = count !== cells.length;
	cells.length = count;
	return isFewer;
};

defineMethods(registryPrototype, {
	register(target, held, token = undefined) {
		const state = heldOf(
			this,
			CLASS_FINALIZATION_REGISTRY,
			"FinalizationRegistry.prototype.register"
		);
		if (!isWeakKey(target)) {
			throw new TypeError(
				"FinalizationRegistry.prototype.register: invalid target"
			);
		}
		if (runtime.sameValue(target, held)) {
			throw new TypeError(
				"FinalizationRegistry.prototype.register: target and holdings must not be same"
			);
		}
		if (token !== undefined && !isWeakKey(token)) {
			throw new TypeError(`Invalid unregisterToken ('${showPlain(token)}')`);
		}
		runtime.push(state.cells, {
			target: newWeak(target),
			held,
			token: token === undefined ? undefined : newWeak(token)
		});
	},
	unregister(token) {
		const state = heldOf(
			this,
			CLASS_FINALIZATION_REGISTRY,
			"FinalizationRegistry.prototype.unregister"
		);
		if (!isWeakKey(token)) {
			throw new TypeError(`Invalid unregisterToken ('${showPlain(token)}')`);
		}
		return filterCells(
			state.cells,
			(cell) => cell.token === undefined || !runtime.hasHeld(cell.token, token)
		);
	}
});
defineTag(registryPrototype, "FinalizationRegistry");

defineConstructor(
	"FinalizationRegistry",
	1,
	function (cleanup) {
		checkNew(new.target, "FinalizationRegistry");
		if (!runtime.isCallable(cleanup)) {
			throw new TypeError("FinalizationRegistry: cleanup must be callable");
		}
		const registry = runtime.createFrom(
			new.target,
			FINALIZATION_REGISTRY_PROTOTYPE,
			CLASS_FINALIZATION_REGISTRY
		);
		runtime.setData(registry, { cleanup, cells: [] });
		runtime.setHeld(registries, registry, true);
		return registry;
	},
	registryPrototype
);

/**
 * `CleanupFinalizationRegistry` of every registry.
 * @returns {boolean} whether a callback was called
 */
const cleanUp = () => {
	let hasCalled = false;
	const cursor = runtime.newCursor(registries);
	while (runtime.moveCursor(cursor)) {
		const { cleanup, cells } = runtime.dataOf(runtime.cursorKey(cursor));
		const dead = [];
		filterCells(cells, (cell) => {
			if (runtime.countHeld(cell.target) > 0) return true;
			runtime.push(dead, cell.held);
			return false;
		});
		for (let i = 0; i < dead.length; i++) {
			hasCalled = true;
			runtime.call(cleanup, undefined, dead[i]);
		}
	}
	return hasCalled;
};

const runJobs = runtime.RUN_JOBS();
let collections = runtime.collectionsRun();
runtime.RUN_JOBS((value) => {
	runtime.call(runJobs, undefined, value);
	runtime.clearHeld(kept);
	if (runtime.collectionsRun() === collections) return;
	collections = runtime.collectionsRun();
	if (cleanUp()) {
		runtime.call(runJobs, undefined, undefined);
		runtime.clearHeld(kept);
	}
});
