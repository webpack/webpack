"use strict";

const assert = require("assert");

/** @import { Configuration } from "../../../../" */

const hasBigInt = typeof BigInt !== "undefined";
const hasErrorCause =
	typeof new Error("test", { cause: new Error("cause") }).cause !== "undefined";
const hasAggregateError = typeof AggregateError !== "undefined";

/** @typedef {Error & { cause: Error }} ErrorWithErrorCause */
/** @typedef {Error & { cause: string }} ErrorWithStringCause */
/** @typedef {Error & { cause: { string: string, number: number } }} ErrorWithObjectCause */
/** @typedef {Error & { cause: Error, errors: [ErrorWithStringCause, string] }} AggregateErrorWithCause */

/**
 * @typedef {{
 * number: number,
 * number1: number,
 * number2: number,
 * string: string,
 * error?: ErrorWithErrorCause,
 * error1?: ErrorWithObjectCause,
 * aggregateError?: AggregateErrorWithCause,
 * bigint?: bigint,
 * bigint1?: bigint,
 * bigint2?: bigint,
 * bigint3?: bigint,
 * bigint4?: bigint,
 * bigint5?: bigint,
 * bigint6?: bigint,
 * bigint7?: bigint,
 * obj?: { foo: bigint },
 * set?: Set<bigint>,
 * arr?: bigint[],
 * }} CachedValue every value kind the cache has to restore
 */

/**
 * @returns {CachedValue} every value kind the cache has to restore
 */
const createValue = () => {
	/** @type {CachedValue} */
	const value = { number: 42, number1: 3.14, number2: 6.2, string: "string" };
	if (hasErrorCause) {
		value.error = /** @type {ErrorWithErrorCause} */ (
			new Error("error", { cause: new Error("cause") })
		);
		value.error1 = /** @type {ErrorWithObjectCause} */ (
			new Error("error", {
				cause: { string: "string", number: 42 }
			})
		);
	}
	if (hasAggregateError) {
		value.aggregateError = /** @type {AggregateErrorWithCause} */ (
			new AggregateError(
				[new Error("first", { cause: "nested cause" }), "second"],
				"aggregate error",
				{ cause: new Error("cause") }
			)
		);
	}
	if (hasBigInt) {
		value.bigint = BigInt(5);
		value.bigint1 = BigInt(124);
		value.bigint2 = BigInt(125);
		value.bigint3 = BigInt("12345678901234567890");
		value.bigint4 = BigInt(5);
		value.bigint5 = BigInt(1000000);
		value.bigint6 = BigInt(128);
		value.bigint7 = BigInt(2147483647);
		value.obj = { foo: BigInt(-10) };
		value.set = new Set([BigInt(1), BigInt(2)]);
		value.arr = [BigInt(256), BigInt(257), BigInt(258)];
	}
	return value;
};

/**
 * @param {CachedValue} restored what the cache gave back
 * @returns {void}
 */
const assertRestored = (restored) => {
	const expected = createValue();
	/** @type {(keyof CachedValue)[]} */
	const plainKeys = ["number", "number1", "number2", "string", "obj", "arr"];
	for (const key of plainKeys) {
		if (key in expected) assert.deepStrictEqual(restored[key], expected[key]);
	}
	for (let i = 0; i < 8; i++) {
		const key = /** @type {keyof CachedValue} */ (
			i === 0 ? "bigint" : `bigint${i}`
		);
		if (key in expected) assert.strictEqual(restored[key], expected[key]);
	}
	if (hasBigInt) {
		assert.deepStrictEqual(
			[.../** @type {Set<bigint>} */ (restored.set)],
			[.../** @type {Set<bigint>} */ (expected.set)]
		);
	}
	if (hasErrorCause) {
		assert.strictEqual(
			/** @type {ErrorWithErrorCause} */ (restored.error).cause.message,
			"cause"
		);
		assert.deepStrictEqual(
			/** @type {ErrorWithObjectCause} */ (restored.error1).cause,
			{
				string: "string",
				number: 42
			}
		);
	}
	if (hasAggregateError) {
		const aggregateError = /** @type {AggregateErrorWithCause} */ (
			restored.aggregateError
		);
		assert.strictEqual(aggregateError.message, "aggregate error");
		assert.strictEqual(aggregateError.cause.message, "cause");
		assert.strictEqual(aggregateError.errors[0].message, "first");
		assert.strictEqual(aggregateError.errors[0].cause, "nested cause");
		assert.strictEqual(aggregateError.errors[1], "second");
	}
};

/** @type {Configuration} */
module.exports = {
	target: "node",
	plugins: [
		(compiler) => {
			const name = "CustomCacheItemTypes";
			compiler.hooks.thisCompilation.tap(name, (compilation) => {
				compilation.hooks.processAssets.tapPromise(
					{
						name,
						stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
					},
					async () => {
						const cacheItem = compilation
							.getCache(name)
							.getItemCache("test.ext", null);
						/** @type {CachedValue | undefined} */
						const restored = await cacheItem.getPromise();
						if (restored) {
							try {
								assertRestored(restored);
							} catch (err) {
								compilation.errors.push(
									new compiler.webpack.WebpackError(
										`restored cache item differs: ${
											/** @type {Error} */ (err).message
										}`
									)
								);
							}
						} else {
							await cacheItem.storePromise(createValue());
						}
						const { cache } = compiler.options;
						compilation.emitAsset(
							"cache-result.json",
							new compiler.webpack.sources.RawSource(
								JSON.stringify({
									filesystem:
										typeof cache === "object" && cache.type === "filesystem",
									restored: Boolean(restored)
								})
							)
						);
					}
				);
			});
		}
	]
};
