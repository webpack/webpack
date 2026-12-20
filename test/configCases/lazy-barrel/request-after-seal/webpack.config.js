"use strict";

const { EntryPlugin } = require("../../../../");

/** @import { Compilation, Compiler, Configuration, WebpackError } from "../../../../" */
/** @typedef {{ results: (WebpackError | null | undefined)[], lateDone: Promise<void> }} LateTree what `late.js` reported, and when */

const PLUGIN_NAME = "RequestAfterSealPlugin";

/**
 * Adds `late.js` when seal starts and holds seal until its request reaches the
 * barrel's deferred `./b`, then holds `./b` until seal has stopped the queues.
 * @param {Compiler} compiler compiler
 * @returns {void}
 */
const requestAfterSeal = (compiler) => {
	/** @type {() => void} */
	let onRequested = () => {};
	/** @type {Promise<void>} */
	let sealed = Promise.resolve();
	/** @type {WeakMap<Compilation, LateTree>} */
	const lateTrees = new WeakMap();
	compiler.hooks.normalModuleFactory.tap(PLUGIN_NAME, (factory) => {
		factory.hooks.beforeResolve.tapAsync(
			PLUGIN_NAME,
			(resolveData, callback) => {
				if (resolveData.request !== "./b") return callback();
				onRequested();
				sealed.then(() => callback());
			}
		);
	});
	compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
		/** @type {Promise<void>} */
		const requested = new Promise((resolve) => {
			onRequested = resolve;
		});
		/** @type {() => void} */
		let onSealed = () => {};
		sealed = new Promise((resolve) => {
			onSealed = resolve;
		});
		/** @type {(WebpackError | null | undefined)[]} */
		const results = [];
		/** @type {Promise<void>} */
		const lateDone = new Promise((resolve) => {
			compilation.hooks.seal.tap(PLUGIN_NAME, () => {
				compilation.addModuleTree(
					{
						context: compiler.context,
						dependency: EntryPlugin.createDependency("./late.js", {
							name: "late"
						})
					},
					(err) => {
						results.push(err);
						resolve();
					}
				);
			});
		});
		compilation.hooks.optimizeTree.tapPromise(PLUGIN_NAME, () => requested);
		compilation.hooks.afterSeal.tap(PLUGIN_NAME, () => onSealed());
		lateTrees.set(compilation, { results, lateDone });
	});
	compiler.hooks.afterCompile.tapPromise(PLUGIN_NAME, async (compilation) => {
		const { results, lateDone } = /** @type {LateTree} */ (
			lateTrees.get(compilation)
		);
		await lateDone;
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setImmediate(resolve);
			})
		);
		// the refused re-export fails the late tree, once
		expect(results).toHaveLength(1);
		expect(results[0] && results[0].message).toBe("Queue was stopped");
		expect(results[0] && results[0].code).toBe("ERR_WEBPACK_QUEUE_STOPPED");
		expect(compilation.errors).toHaveLength(0);
	});
};

/** @type {Configuration} */
module.exports = {
	entry: "./index.js",
	optimization: { sideEffects: true, providedExports: true },
	module: {
		rules: [{ test: /(barrel|[ab])\.js$/, sideEffects: false }]
	},
	plugins: [requestAfterSeal]
};
