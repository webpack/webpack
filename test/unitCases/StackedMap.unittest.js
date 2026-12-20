"use strict";

const StackedMap = require("../../lib/javascript/StackedMap");

/** @typedef {StackedMap<string, string | number | undefined>} TestMap */

describe("StackedMap", () => {
	it("should behave like a map in a single layer", () => {
		/** @type {TestMap} */
		const map = new StackedMap();
		map.set("a", 1);
		map.set("b", 2);
		expect(map.get("a")).toBe(1);
		expect(map.has("a")).toBe(true);
		expect(map.get("missing")).toBeUndefined();
		expect(map.has("missing")).toBe(false);
		map.delete("a");
		expect(map.get("a")).toBeUndefined();
		expect(map.has("a")).toBe(false);
		expect(map.size).toBe(1);
	});

	it("should preserve explicit undefined values", () => {
		/** @type {TestMap} */
		const map = new StackedMap();
		map.set("u", undefined);
		expect(map.get("u")).toBeUndefined();
		expect(map.has("u")).toBe(true);
		const child = map.createChild();
		expect(child.get("u")).toBeUndefined();
		expect(child.has("u")).toBe(true);
	});

	it("should see parent values from child layers", () => {
		/** @type {TestMap} */
		const parent = new StackedMap();
		parent.set("a", 1);
		const child = parent.createChild();
		expect(child.get("a")).toBe(1);
		expect(child.has("a")).toBe(true);
		child.set("a", 2);
		expect(child.get("a")).toBe(2);
		expect(parent.get("a")).toBe(1);
	});

	it("should shadow deletions in child layers only", () => {
		/** @type {TestMap} */
		const parent = new StackedMap();
		parent.set("a", 1);
		const child = parent.createChild();
		child.delete("a");
		expect(child.get("a")).toBeUndefined();
		expect(child.has("a")).toBe(false);
		expect(parent.get("a")).toBe(1);
		expect(parent.has("a")).toBe(true);
	});

	it("should answer repeated lookups after memoization consistently", () => {
		/** @type {TestMap} */
		const parent = new StackedMap();
		parent.set("a", 1);
		const child = parent.createChild();
		expect(child.get("a")).toBe(1);
		expect(child.get("a")).toBe(1);
		expect(child.get("missing")).toBeUndefined();
		expect(child.get("missing")).toBeUndefined();
		expect(child.has("missing")).toBe(false);
	});

	it("should support grandchildren with intermediate shadowing", () => {
		/** @type {TestMap} */
		const root = new StackedMap();
		root.set("x", "root");
		root.set("y", "root");
		const mid = root.createChild();
		mid.set("x", "mid");
		mid.delete("y");
		const leaf = mid.createChild();
		expect(leaf.get("x")).toBe("mid");
		expect(leaf.get("y")).toBeUndefined();
		expect(leaf.has("y")).toBe(false);
		leaf.set("y", "leaf");
		expect(leaf.get("y")).toBe("leaf");
		expect(mid.get("y")).toBeUndefined();
		expect(root.get("y")).toBe("root");
	});

	it("should enumerate visible entries via asArray/asSet/asPairArray/asMap", () => {
		/** @type {TestMap} */
		const root = new StackedMap();
		root.set("a", 1);
		root.set("b", 2);
		root.set("u", undefined);
		const child = root.createChild();
		child.set("c", 3);
		child.delete("b");
		expect(child.asArray().sort()).toEqual(["a", "c", "u"]);
		expect([...child.asSet()].sort()).toEqual(["a", "c", "u"]);
		const pairs = child.asPairArray().sort((x, y) => (x[0] < y[0] ? -1 : 1));
		expect(pairs).toEqual([
			["a", 1],
			["c", 3],
			["u", undefined]
		]);
		expect(child.asMap().get("c")).toBe(3);
		expect(child.size).toBe(3);
	});

	it("should keep answering correctly after size/compression", () => {
		/** @type {TestMap} */
		const root = new StackedMap();
		root.set("a", 1);
		const child = root.createChild();
		child.set("b", 2);
		child.delete("a");
		expect(child.size).toBe(1);
		expect(child.get("a")).toBeUndefined();
		expect(child.get("b")).toBe(2);
		child.set("a", 5);
		expect(child.get("a")).toBe(5);
		expect(child.size).toBe(2);
	});

	it("should answer has() through the parent chain and memoize misses", () => {
		/** @type {TestMap} */
		const root = new StackedMap();
		root.set("a", 1);
		root.set("u", undefined);
		const mid = root.createChild();
		const leaf = mid.createChild();
		// walk hit two layers up
		expect(leaf.has("a")).toBe(true);
		// explicit undefined counts as present
		expect(leaf.has("u")).toBe(true);
		// walk miss writes a tombstone, the second lookup answers from it
		expect(leaf.has("missing")).toBe(false);
		expect(leaf.has("missing")).toBe(false);
		expect(leaf.get("missing")).toBeUndefined();
	});

	it("should enumerate an untouched root layer as empty", () => {
		/** @type {TestMap} */
		const root = new StackedMap();
		expect(root.asArray()).toEqual([]);
		expect(root.size).toBe(0);
		root.set("a", 1);
		expect(root.asArray()).toEqual(["a"]);
	});

	it("should memoize parent hits into a writing child layer", () => {
		/** @type {TestMap} */
		const root = new StackedMap();
		root.set("a", 1);
		root.set("c", 3);
		const child = root.createChild();
		child.set("b", 2);
		// child owns a map, so the parent hit is cached there for has and get;
		// each key first probes via a different method to cover both memo writes
		expect(child.has("a")).toBe(true);
		expect(child.has("a")).toBe(true);
		expect(child.get("c")).toBe(3);
		expect(child.get("c")).toBe(3);
	});

	it("should let children observe later parent writes of new keys", () => {
		// both the historical array design (shared Map objects) and a linked
		// design expose parent writes made after child creation
		/** @type {TestMap} */
		const parent = new StackedMap();
		const child = parent.createChild();
		parent.set("late", 42);
		expect(child.get("late")).toBe(42);
	});

	describe("stale views (parent used again while child references live on)", () => {
		it("should keep answering own and inherited keys from a stale child", () => {
			/** @type {TestMap} */
			const root = new StackedMap();
			root.set("r", 9);
			const a = root.createChild();
			a.set("k", 1);
			// switching back to the root abandons `a`
			root.set("r2", 10);
			expect(a.get("k")).toBe(1);
			expect(a.get("r")).toBe(9);
			expect(a.has("k")).toBe(true);
			expect(root.get("k")).toBeUndefined();
		});

		it("should expose later live-chain writes to stale views", () => {
			/** @type {TestMap} */
			const root = new StackedMap();
			const a = root.createChild();
			a.set("k", 1);
			root.set("late", 42);
			expect(a.get("late")).toBe(42);
			expect(a.has("late")).toBe(true);
		});

		it("should keep sibling branch writes invisible to stale views", () => {
			/** @type {TestMap} */
			const root = new StackedMap();
			root.set("r", 9);
			const a = root.createChild();
			a.set("k", 1);
			const b = a.createChild();
			b.set("k", 2);
			// creating a sibling of `b` abandons it
			const d = a.createChild();
			d.set("r", 7);
			d.set("k", 3);
			expect(b.get("k")).toBe(2);
			expect(b.get("r")).toBe(9);
			expect(b.has("r")).toBe(true);
			expect(d.get("r")).toBe(7);
			// returning to `a` abandons `d` too; both stale views stay intact
			expect(a.get("r")).toBe(9);
			expect(a.get("k")).toBe(1);
			expect(d.get("r")).toBe(7);
			expect(d.get("k")).toBe(3);
			expect(b.get("k")).toBe(2);
		});

		it("should answer through a deep stale chain", () => {
			/** @type {TestMap} */
			const root = new StackedMap();
			root.set("x", "root");
			const a = root.createChild();
			a.set("a", 1);
			const b = a.createChild();
			b.set("b", 2);
			const c = b.createChild();
			c.set("c", 3);
			c.delete("x");
			root.set("y", "afterwards");
			expect(c.get("c")).toBe(3);
			expect(c.get("b")).toBe(2);
			expect(c.get("a")).toBe(1);
			expect(c.get("x")).toBeUndefined();
			expect(c.has("x")).toBe(false);
			expect(c.get("y")).toBe("afterwards");
			expect(b.get("x")).toBe("root");
			expect(b.get("c")).toBeUndefined();
		});

		it("should accept writes and deletes on stale views", () => {
			/** @type {TestMap} */
			const root = new StackedMap();
			root.set("r", 9);
			const a = root.createChild();
			a.set("k", 1);
			root.set("r2", 10);
			a.set("z", 5);
			a.delete("r");
			expect(a.get("z")).toBe(5);
			expect(a.get("r")).toBeUndefined();
			expect(a.has("r")).toBe(false);
			expect(a.get("k")).toBe(1);
			expect(root.get("r")).toBe(9);
			expect(root.get("z")).toBeUndefined();
		});

		it("should preserve explicit undefined in stale views", () => {
			/** @type {TestMap} */
			const root = new StackedMap();
			const a = root.createChild();
			a.set("u", undefined);
			root.set("other", 1);
			expect(a.get("u")).toBeUndefined();
			expect(a.has("u")).toBe(true);
		});

		it("should enumerate stale views", () => {
			/** @type {TestMap} */
			const root = new StackedMap();
			root.set("r", 9);
			const a = root.createChild();
			a.set("k", 1);
			a.delete("r");
			const b = root.createChild();
			b.set("other", 2);
			expect(a.asArray().sort()).toEqual(["k"]);
			expect(a.asPairArray().sort((x, y) => (x[0] < y[0] ? -1 : 1))).toEqual([
				["k", 1]
			]);
			expect(a.size).toBe(1);
			expect(b.asArray().sort()).toEqual(["other", "r"]);
		});

		it("should support children of stale views", () => {
			/** @type {TestMap} */
			const root = new StackedMap();
			root.set("r", 9);
			const a = root.createChild();
			a.set("k", 1);
			root.set("r2", 10);
			const child = a.createChild();
			expect(child.get("k")).toBe(1);
			expect(child.get("r")).toBe(9);
			child.set("k", 2);
			expect(child.get("k")).toBe(2);
			expect(a.get("k")).toBe(1);
			expect(child.asArray().sort()).toEqual(["k", "r", "r2"]);
		});
	});
	it("should not grow a parent-less layer on misses", () => {
		/** @type {TestMap} */
		const root = new StackedMap();
		root.set("a", 1);
		expect(root.get("missing")).toBeUndefined();
		expect(root.has("missing")).toBe(false);
		expect(/** @type {NonNullable<TestMap["map"]>} */ (root.map).size).toBe(1);
		const child = root.createChild();
		expect(child.get("missing")).toBeUndefined();
		expect(child.has("other")).toBe(false);
		expect(/** @type {NonNullable<TestMap["map"]>} */ (root.map).size).toBe(1);
		expect(child.asArray()).toEqual(["a"]);
	});

	it("should iterate the visible keys without copying", () => {
		/** @type {TestMap} */
		const root = new StackedMap();
		root.set("a", 1);
		root.set("b", 2);
		const child = root.createChild();
		child.set("c", 3);
		child.delete("a");
		expect(child.get("x")).toBeUndefined();
		expect([...child.keys()].sort()).toEqual(["b", "c"]);
		expect([...root.keys()].sort()).toEqual(["a", "b"]);
	});
});
