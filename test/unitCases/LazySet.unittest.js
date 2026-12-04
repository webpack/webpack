"use strict";

const webpack = require("webpack");
const LazySet = require("../../lib/util/LazySet");

describe("LazySet", () => {
	it("should not allocate a backing set for empty reads or queued inputs", () => {
		/** @type {LazySet<string>} */
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		expect(sut.size).toBe(0);
		expect(sut.has("a")).toBe(false);
		expect(sut.delete("a")).toBe(false);
		sut.addAll(["a"]);
		expect(sut._set).toBeUndefined();
		sut.clear();
		expect(sut.size).toBe(0);
		expect(sut._set).toBeUndefined();
	});

	it("should keep an iterator opened on an empty set live", () => {
		/** @type {LazySet<string>} */
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		const entries = sut.entries();
		const keys = sut.keys();
		const values = sut.values();
		sut.add("a");
		sut.forEach((value) => {
			if (value === "a") sut.addAll(["b"]);
		}, undefined);
		expect([...entries]).toEqual([
			["a", "a"],
			["b", "b"]
		]);
		expect([...keys]).toEqual(["a", "b"]);
		expect([...values]).toEqual(["a", "b"]);
	});

	it("should round-trip empty and queued sets", async () => {
		const { buffersSerializer } = webpack.util.serialization;
		/** @type {LazySet<string>} */
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		const empty = await buffersSerializer.serialize(sut, {});
		expect(sut._set).toBeUndefined();
		sut.addAll(["a", "b"]);
		const queued = await buffersSerializer.serialize(sut, {});
		const restored = /** @type {LazySet<string>} */ (
			await buffersSerializer.deserialize(queued, {})
		);
		expect(await buffersSerializer.deserialize(empty, {})).toHaveProperty(
			"size",
			0
		);
		expect([...restored]).toEqual(["a", "b"]);
	});

	it("addAll", () => {
		const a = new Set(["a"]);
		const sut = new LazySet(a);
		const empty = new LazySet([]);
		expect(sut.size).toBe(1);
		sut.addAll(empty);
		// An empty lazy set is dropped, so the queue is never even allocated
		expect(sut._toMerge).toBeUndefined();
		expect(sut.size).toBe(1);
		const b = new Set(["b"]);
		sut.addAll(b);
		expect(sut._toMerge).toContain(b);
		expect(sut.size).toBe(2);
		const c = new LazySet(["c"]);
		sut.addAll(c);
		expect(sut._toMerge).toContain(c._set);
		expect(sut.size).toBe(3);
		expect(/** @type {Set<Iterable<string>>} */ (sut._toMerge).size).toBe(0);
	});

	it("should not allocate the merge queue until something is queued", () => {
		const sut = new LazySet(["a"]);
		expect(sut._toMerge).toBeUndefined();
		sut.add("b");
		expect(sut._toMerge).toBeUndefined();
		expect(sut.size).toBe(2);
		expect([...sut].sort()).toStrictEqual(["a", "b"]);
	});

	it("should clear a set that never queued anything", () => {
		const sut = new LazySet(["a"]);
		sut.clear();
		expect(sut.size).toBe(0);
		expect(sut._toMerge).toBeUndefined();
	});

	it("should clear the queue once it exists", () => {
		const sut = new LazySet(["a"]);
		sut.addAll(new Set(["b"]));
		sut.addAll(new LazySet(["c"]));
		sut.clear();
		expect(sut.size).toBe(0);
		expect(/** @type {Set<Iterable<string>>} */ (sut._toMerge).size).toBe(0);
		expect([...sut]).toStrictEqual([]);
	});

	it("should merge a set that only ever queued plain iterables", () => {
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		sut.addAll(new Set(["a", "b"]));
		expect(sut.size).toBe(2);
	});

	it("should merge a set that only ever queued lazy sets", () => {
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		sut.addAll(new LazySet(["a", "b"]));
		expect(sut.size).toBe(2);
		expect([...sut].sort()).toStrictEqual(["a", "b"]);
	});

	it("should queue what a lazy set holds instead of the lazy set", () => {
		const shared = new Set(["x"]);
		const first = new LazySet(["a"]);
		first.addAll(shared);
		const second = new LazySet(["b"]);
		second.addAll(shared);
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		sut.addAll(first);
		sut.addAll(second);
		expect(sut._toMerge).not.toContain(first);
		expect(sut._toMerge).not.toContain(second);
		expect(sut._toMerge).toContain(first._set);
		expect(sut._toMerge).toContain(second._set);
		// Both lazy sets queued the same iterable, which stays queued once
		expect(/** @type {Set<Iterable<string>>} */ (sut._toMerge).size).toBe(3);
		expect([...sut].sort()).toStrictEqual(["a", "b", "x"]);
	});

	it("should see an item added to a queued lazy set before the merge", () => {
		const inner = new LazySet(["a"]);
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		sut.addAll(inner);
		inner.add("b");
		expect([...sut].sort()).toStrictEqual(["a", "b"]);
	});

	it("should queue the iterables of a lazy set that holds no item of its own", () => {
		const queued = new Set(["a"]);
		/** @type {LazySet<string>} */
		const inner = new LazySet();
		inner.addAll(queued);
		const sut = new LazySet(["b"]);
		sut.addAll(inner);
		expect(sut._toMerge).toContain(queued);
		expect(sut._toMerge).not.toContain(inner._set);
		expect([...sut].sort()).toStrictEqual(["a", "b"]);
	});

	it("should queue a lazy set that was merged before it was added", () => {
		/** @type {LazySet<string>} */
		const inner = new LazySet();
		inner.addAll(new Set(["a"]));
		expect(inner.size).toBe(1);
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		sut.addAll(inner);
		expect(sut._toMerge).toContain(inner._set);
		expect([...sut]).toStrictEqual(["a"]);
	});

	it("should merge a lazy set holding both queue kinds", () => {
		const inner = new LazySet(["a"]);
		inner.addAll(new Set(["b"]));
		inner.addAll(new LazySet(["c"]));
		const sut = new LazySet(["d"]);
		sut.addAll(inner);
		expect([...sut].sort()).toStrictEqual(["a", "b", "c", "d"]);
	});

	it("should merge lazy sets nested several levels deep", () => {
		const leaf = new LazySet(["a"]);
		const middle = new LazySet(["b"]);
		middle.addAll(leaf);
		const top = new LazySet(["c"]);
		top.addAll(middle);
		/** @type {LazySet<string>} */
		const sut = new LazySet();
		sut.addAll(top);
		expect([...sut].sort()).toStrictEqual(["a", "b", "c"]);
	});

	it("should report emptiness once something is queued", () => {
		/** @type {LazySet<string>} */
		const empty = new LazySet();
		expect(empty._isEmpty()).toBe(true);
		expect(new LazySet(["a"])._isEmpty()).toBe(false);
		/** @type {LazySet<string>} */
		const queued = new LazySet();
		queued.addAll(new Set(["a"]));
		expect(queued._isEmpty()).toBe(false);
		/** @type {LazySet<string>} */
		const nested = new LazySet();
		nested.addAll(new LazySet(["a"]));
		expect(nested._isEmpty()).toBe(false);
	});

	it("should materialize the queue before reporting size", () => {
		const sut = new LazySet(["a"]);
		sut.addAll(new Set(["b"]));
		sut.addAll(new LazySet(["c"]));
		expect(sut.size).toBe(3);
		expect([...sut].sort()).toStrictEqual(["a", "b", "c"]);
	});

	it("should add straight to the set once it was iterated", () => {
		const sut = new LazySet(["a"]);
		expect([...sut]).toStrictEqual(["a"]);
		sut.addAll(new Set(["b"]));
		sut.addAll(new LazySet(["c"]));
		expect(sut._toMerge).toBeUndefined();
		expect(sut._set).toEqual(new Set(["a", "b", "c"]));
	});

	it("should merge once the queue holds more than 100000 entries", () => {
		const sut = /** @type {LazySet<number>} */ (new LazySet());
		for (let i = 0; i <= 100000; i++) {
			sut.addAll(new LazySet([i]));
		}
		expect(/** @type {Set<Iterable<number>>} */ (sut._toMerge).size).toBe(0);
		expect(sut._set).toHaveProperty("size", 100001);
		expect(sut.size).toBe(100001);
	});
});
