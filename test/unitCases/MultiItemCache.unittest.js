"use strict";

const Cache = require("../../lib/cache/Cache");
const {
	ItemCacheFacade,
	MultiItemCache
} = require("../../lib/cache/CacheFacade");

/** @typedef {{ name: string }} ItemData */

describe("MultiItemCache", () => {
	it("throws when getting items from an empty Cache", () => {
		const multiItemCache = new MultiItemCache(generateItemCaches(0));
		// Asserts the error type rather than its text: JSC (Bun) words the
		// "not a function" TypeError differently than V8.
		expect(() =>
			multiItemCache.get((err, /** @type {ItemData | undefined} */ _result) =>
				// @ts-expect-error called on purpose: no item answers, so `err` is undefined and calling it throws
				err()
			)
		).toThrow(TypeError);
	});

	it("returns the single ItemCacheFacade when passed an array of length 1", () => {
		const itemCaches = generateItemCaches(1);
		expect(MultiItemCache.from(itemCaches)).toBe(itemCaches[0]);
	});

	it("wraps no ItemCacheFacades", () => {
		expect(MultiItemCache.from([])).toBeInstanceOf(MultiItemCache);
	});

	it("wraps several ItemCacheFacades", () => {
		const itemCaches = generateItemCaches(2);
		expect(MultiItemCache.from(itemCaches)).toBeInstanceOf(MultiItemCache);
	});

	it("retrieves items from the underlying Cache when get is called", () => {
		const itemCaches = generateItemCaches(10);
		const multiItemCache = new MultiItemCache(itemCaches);
		const callback = (
			/** @type {Error | null | undefined} */ err,
			/** @type {ItemData | undefined} */ res
		) => {
			expect(err).toBeNull();
			expect(res).toBeInstanceOf(Object);
		};
		for (let i = 0; i < 10; ++i) {
			multiItemCache.get(callback);
		}
	});

	it("can get() a large number of items without exhausting the stack", () => {
		const itemCaches = generateItemCaches(10000, () => undefined);
		const multiItemCache = new MultiItemCache(itemCaches);
		let callbacks = 0;
		const callback = (
			/** @type {Error | null | undefined} */ err,
			/** @type {ItemData | undefined} */ res
		) => {
			expect(err).toBeNull();
			expect(res).toBeUndefined();
			++callbacks;
		};
		multiItemCache.get(callback);
		expect(callbacks).toBe(1);
	});

	it("resolves getPromise with the first item that has data", async () => {
		let calls = 0;
		const itemCaches = generateItemCaches(3, () =>
			++calls === 2 ? { name: "second" } : undefined
		);
		const multiItemCache = new MultiItemCache(itemCaches);
		await expect(multiItemCache.getPromise()).resolves.toEqual({
			name: "second"
		});
		expect(calls).toBe(2);
	});

	it("resolves getPromise with undefined when no item has data", async () => {
		const itemCaches = generateItemCaches(3, () => undefined);
		const multiItemCache = new MultiItemCache(itemCaches);
		await expect(multiItemCache.getPromise()).resolves.toBeUndefined();
	});

	/**
	 * @param {number} howMany how many generation
	 * @param {(() => ItemData | undefined)=} dataGenerator data generator fn
	 * @returns {InstanceType<typeof ItemCacheFacade>[]} cache facades
	 */
	function generateItemCaches(howMany, dataGenerator) {
		/** @type {InstanceType<typeof ItemCacheFacade>[]} */
		const ret = [];
		for (let i = 0; i < howMany; ++i) {
			const name = `ItemCache${i}`;
			const tag = `ItemTag${i}`;
			const dataGen = dataGenerator || (() => ({ name: tag }));
			const cache = new Cache();
			cache.hooks.get.tapAsync(
				"DataReturner",
				(_identifier, _etag, _gotHandlers, callback) => {
					callback(undefined, dataGen());
				}
			);
			const itemCache = new ItemCacheFacade(cache, name, tag);
			ret[i] = itemCache;
		}
		return ret;
	}
});
