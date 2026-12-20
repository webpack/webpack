/// <reference lib="es2021.weakref" />
// cspell:ignore weakref

"use strict";

const WeakTupleMap = require("../../lib/util/WeakTupleMap");

/** @typedef {import("../../lib/util/WeakTupleMap").TupleElement} TupleElement */
/** @typedef {WeakTupleMap<TupleElement[], string | number>} TestMap */

describe("WeakTupleMap", () => {
	it("should store and read values keyed by primitive tuples", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		map.set("a", "b", 1);
		expect(map.get("a", "b")).toBe(1);
		expect(map.has("a", "b")).toBe(true);
		// a shorter prefix is a distinct key with no value of its own
		expect(map.has("a")).toBe(false);
		expect(map.get("a")).toBeUndefined();
	});

	it("should store and read values keyed by object (weak) tuples", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		const keyA = {};
		const keyB = { id: "b" };
		map.set(keyA, keyB, "value");
		expect(map.get(keyA, keyB)).toBe("value");
		expect(map.has(keyA, keyB)).toBe(true);
		expect(map.get(keyA, {})).toBeUndefined();
	});

	it("should hold function elements weakly", async () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		/** @type {WeakRef<() => void>[]} */
		const refs = [];
		(() => {
			for (let i = 0; i < 50; i++) {
				// ModuleGraph.cached keys its cache by the cached function
				const fn = () => {};
				map.set(fn, "value");
				expect(map.get(fn)).toBe("value");
				refs.push(new WeakRef(fn));
			}
		})();
		// a WeakRef target stays alive until the current job ends
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setImmediate(resolve);
			})
		);
		/** @type {() => void} */ (globalThis.gc)();
		// Bun's conservative stack scan may keep any one function alive, while a
		// map holding them strongly keeps every one.
		expect(refs.some((ref) => ref.deref() === undefined)).toBe(true);
	});

	it("should mix weak and strong key elements in one tuple", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		const obj = {};
		map.set(obj, "x", 42);
		map.set("x", obj, 43);
		expect(map.get(obj, "x")).toBe(42);
		expect(map.get("x", obj)).toBe(43);
	});

	it("should store a value at the empty tuple", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		map.set(7);
		expect(map.has()).toBe(true);
		expect(map.get()).toBe(7);
	});

	it("should overwrite an existing value", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		map.set("k", 1);
		map.set("k", 2);
		expect(map.get("k")).toBe(2);
	});

	it("should report misses without creating trie nodes", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		expect(map.has("missing")).toBe(false);
		expect(map.get("missing")).toBeUndefined();
		expect(map.has({}, "x")).toBe(false);
		expect(map.get({}, "x")).toBeUndefined();
	});

	describe("provide", () => {
		it("should compute and cache a value on a miss", () => {
			/** @type {WeakTupleMap<number[], number>} */
			const map = new WeakTupleMap();
			/** @type {jest.Mock<number, [number, number], void>} */
			const factory = jest.fn(
				(/** @type {number} */ a, /** @type {number} */ b) => a + b
			);
			expect(map.provide(2, 3, factory)).toBe(5);
			expect(map.provide(2, 3, factory)).toBe(5);
			// second call is served from the cache
			expect(factory).toHaveBeenCalledTimes(1);
			expect(factory).toHaveBeenCalledWith(2, 3);
		});

		it("should provide a value at the empty tuple", () => {
			/** @type {TestMap} */
			const map = new WeakTupleMap();
			expect(map.provide(() => "only")).toBe("only");
		});
	});

	describe("cachedProvide", () => {
		it("should call compute with thisArg and the key args on a miss", () => {
			/** @type {TestMap} */
			const map = new WeakTupleMap();
			/** @type {jest.Mock<string, [string, string, string], void>} */
			const compute = jest.fn(
				(
					/** @type {string} */ thisArg,
					/** @type {string} */ a,
					/** @type {string} */ b
				) => `${thisArg}:${a}:${b}`
			);
			const args = ["a", "b"];
			expect(map.cachedProvide(compute, "T", args)).toBe("T:a:b");
			expect(map.cachedProvide(compute, "T", args)).toBe("T:a:b");
			expect(compute).toHaveBeenCalledTimes(1);
			expect(compute).toHaveBeenCalledWith("T", "a", "b");
		});

		it("should key on the compute function so different computers do not collide", () => {
			/** @type {TestMap} */
			const map = new WeakTupleMap();
			const first = () => 1;
			const second = () => 2;
			expect(map.cachedProvide(first, null, [])).toBe(1);
			expect(map.cachedProvide(second, null, [])).toBe(2);
		});
	});

	describe("delete", () => {
		it("should remove a stored value while leaving deeper keys intact", () => {
			/** @type {TestMap} */
			const map = new WeakTupleMap();
			map.set("a", "b", 1);
			map.set("a", "b", "c", 2);
			map.delete("a", "b");
			expect(map.has("a", "b")).toBe(false);
			expect(map.get("a", "b")).toBeUndefined();
			expect(map.get("a", "b", "c")).toBe(2);
		});

		it("should be a no-op when the tuple path does not exist", () => {
			/** @type {TestMap} */
			const map = new WeakTupleMap();
			map.set("a", 1);
			expect(() => map.delete("a", "missing", "deeper")).not.toThrow();
			expect(map.get("a")).toBe(1);
		});
	});

	it("should drop every entry on clear", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		const obj = {};
		map.set("a", 1);
		map.set(obj, 2);
		map.set(3);
		map.clear();
		expect(map.has("a")).toBe(false);
		expect(map.has(obj)).toBe(false);
		expect(map.has()).toBe(false);
		// the cleared map is reusable
		map.set("a", 9);
		expect(map.get("a")).toBe(9);
	});

	it("should reuse existing child nodes for repeated key prefixes", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		const shared = {};
		map.set(shared, "one", 1);
		map.set(shared, "two", 2);
		map.set("s", "one", 3);
		map.set("s", "two", 4);
		expect(map.get(shared, "one")).toBe(1);
		expect(map.get(shared, "two")).toBe(2);
		expect(map.get("s", "one")).toBe(3);
		expect(map.get("s", "two")).toBe(4);
	});

	it("should add distinct object keys into an existing weak child map", () => {
		/** @type {TestMap} */
		const map = new WeakTupleMap();
		const objA = {};
		const objB = {};
		// the first object key creates the weak child map, the second reuses it
		map.set(objA, 1);
		map.set(objB, 2);
		expect(map.get(objA)).toBe(1);
		expect(map.get(objB)).toBe(2);
	});

	it("types a module memo cache by its keys, undefined included", () => {
		const memCache = /** @type {import("../../lib/Compiler").MemCache} */ (
			new WeakTupleMap()
		);
		/** @type {import("../../lib/Compiler").MemCacheKey<string>} */
		const stringKey = "string";
		/** @type {import("../../lib/Compiler").MemCacheKey<string | undefined>} */
		const maybeKey = "maybe";
		/** @type {import("../../lib/Compiler").MemCacheKey<undefined>} */
		const undefinedKey = "undefined";

		memCache.set(stringKey, "a");
		memCache.set(maybeKey, undefined);
		memCache.set(undefinedKey, undefined);
		/** @type {string | undefined} */
		const read = memCache.get(stringKey);
		expect(read).toBe("a");
		expect(memCache.provide(maybeKey, () => undefined)).toBeUndefined();

		// Only type-checked: a value the key does not allow is refused.
		const refused = () => {
			// @ts-expect-error a typed key takes only its value type
			memCache.set(stringKey, 1);
			// @ts-expect-error nor an undefined it does not allow
			memCache.set(stringKey, undefined);
			// @ts-expect-error a key that holds undefined takes nothing else
			memCache.set(undefinedKey, "a");
			// @ts-expect-error provide checks the function against the key's type
			memCache.provide(stringKey, () => 1);
		};
		expect(typeof refused).toBe("function");

		// A plain key reads as unknown, so a plugin types its key to read it
		// back; provide answers with what its function returns.
		memCache.set("plain", { count: 1 });
		/** @type {import("../../lib/Compiler").MemCacheKey<{ count: number }>} */
		const countKey = "plain";
		expect(memCache.get(countKey)).toEqual({ count: 1 });
		/** @type {number} */
		const provided = memCache.provide("other", () => 2);
		expect(provided).toBe(2);
	});
});
