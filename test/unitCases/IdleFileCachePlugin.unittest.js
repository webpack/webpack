"use strict";

require("../helpers/warmup-webpack");

/** @typedef {import("../../lib/cache/PackFileCacheStrategy")} PackFileCacheStrategy */

describe("IdleFileCachePlugin", () => {
	it("postpones serializing once a build starts and stores on the next idle", async () => {
		const webpack = require("../../lib/webpack");
		const IdleFileCachePlugin = require("../../lib/cache/IdleFileCachePlugin");

		const compiler = webpack({
			cache: false,
			infrastructureLogging: { level: "none" }
		});
		/** @type {{ canSerialize: () => boolean, resolve: (stored: boolean) => void }[]} */
		const calls = [];
		/** @type {(() => void)[]} */
		const waiting = [];
		/** @type {Pick<PackFileCacheStrategy, "afterAllStored">} */
		const strategy = {
			afterAllStored: (canSerialize) =>
				new Promise((resolve) => {
					calls.push({
						canSerialize: /** @type {() => boolean} */ (canSerialize),
						resolve
					});
					for (const wake of waiting.splice(0)) wake();
				})
		};
		new IdleFileCachePlugin(
			/** @type {PackFileCacheStrategy} */ (strategy),
			60000,
			0,
			0
		).apply(compiler);

		/**
		 * @param {number} count how many stores to wait for
		 * @returns {Promise<void>} resolves once that many stores started
		 */
		const storesStarted = (count) =>
			new Promise((resolve) => {
				const check = () => {
					if (calls.length >= count) return resolve();
					waiting.push(check);
				};
				check();
			});

		compiler.cache.beginIdle();
		await storesStarted(1);
		expect(calls[0].canSerialize()).toBe(true);

		// a watch rebuild starts while the store captures build dependencies
		await /** @type {Promise<void>} */ (
			new Promise((resolve, reject) => {
				compiler.cache.endIdle((err) => (err ? reject(err) : resolve()));
			})
		);
		expect(calls[0].canSerialize()).toBe(false);
		calls[0].resolve(false);
		// lets the plugin note that the pack is not stored yet
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setImmediate(resolve);
			})
		);

		// not stored yet, so the next idle tries again
		compiler.cache.beginIdle();
		await storesStarted(2);
		expect(calls[1].canSerialize()).toBe(true);
		calls[1].resolve(true);
	});
});
