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

	it("does not let a later idle period serialize an interrupted store", async () => {
		const webpack = require("../../lib/webpack");
		const IdleFileCachePlugin = require("../../lib/cache/IdleFileCachePlugin");

		const compiler = webpack({
			cache: false,
			infrastructureLogging: { level: "none" }
		});
		/** @type {(() => boolean)[]} */
		const calls = [];
		/** @type {Pick<PackFileCacheStrategy, "afterAllStored">} */
		const strategy = {
			afterAllStored: (canSerialize) => {
				calls.push(/** @type {() => boolean} */ (canSerialize));
				// the dependency capture never ends in this test
				return new Promise(() => {});
			}
		};
		new IdleFileCachePlugin(
			/** @type {PackFileCacheStrategy} */ (strategy),
			60000,
			0,
			0
		).apply(compiler);
		const timers = () =>
			/** @type {Promise<void>} */ (
				new Promise((resolve) => {
					setTimeout(resolve, 10);
				})
			);

		compiler.cache.beginIdle();
		await timers();
		expect(calls).toHaveLength(1);
		expect(calls[0]()).toBe(true);

		// a rebuild runs and ends while the store captures build dependencies
		await /** @type {Promise<void>} */ (
			new Promise((resolve, reject) => {
				compiler.cache.endIdle((err) => (err ? reject(err) : resolve()));
			})
		);
		// a large change, so the next idle period starts at once
		await compiler.hooks.done.promise(
			/** @type {import("../../lib/stats/Stats")} */ ({
				startTime: 0,
				endTime: 100
			})
		);
		compiler.cache.beginIdle();
		await timers();
		// its build dependencies are not in this attempt's capture
		expect(calls[0]()).toBe(false);
	});

	it("keeps waiting for the initial store when queued stores are postponed", async () => {
		const webpack = require("../../lib/webpack");
		const IdleFileCachePlugin = require("../../lib/cache/IdleFileCachePlugin");

		const compiler = webpack({
			cache: false,
			infrastructureLogging: { level: "none" }
		});
		let initialStoreLogs = 0;
		compiler.hooks.infrastructureLog.tap("Test", (origin, type, args) => {
			if (args && /^Initial cache was generated/.test(String(args[0]))) {
				initialStoreLogs++;
			}
			return true;
		});
		/** @type {((stored: boolean) => void)[]} */
		const calls = [];
		/** @type {Pick<PackFileCacheStrategy, "afterAllStored">} */
		const strategy = {
			afterAllStored: () =>
				new Promise((resolve) => {
					calls.push(resolve);
				})
		};
		new IdleFileCachePlugin(
			/** @type {PackFileCacheStrategy} */ (strategy),
			60000,
			0,
			0
		).apply(compiler);
		const timers = () =>
			/** @type {Promise<void>} */ (
				new Promise((resolve) => {
					setTimeout(resolve, 10);
				})
			);
		const endIdle = () =>
			/** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.cache.endIdle((err) => (err ? reject(err) : resolve()));
				})
			);

		compiler.cache.beginIdle();
		await timers();
		expect(calls).toHaveLength(1);
		expect(initialStoreLogs).toBe(1);

		// a second store queues behind the first one
		await endIdle();
		await compiler.hooks.done.promise(
			/** @type {import("../../lib/stats/Stats")} */ ({
				startTime: 0,
				endTime: 100
			})
		);
		compiler.cache.beginIdle();
		await timers();
		calls[0](false);
		await timers();
		expect(calls).toHaveLength(2);
		calls[1](false);
		await timers();

		// neither stored the pack, so it is still the initial store
		await endIdle();
		compiler.cache.beginIdle();
		expect(initialStoreLogs).toBe(2);
	});
});
