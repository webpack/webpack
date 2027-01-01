"use strict";

/** @import { Compiler } from "webpack" */

const GENERATED = "./generated.txt built";

/**
 * Holds requests back until others arrive, so the order never depends on timing.
 */
class OrderPlugin {
	/**
	 * @param {Record<string, string>} after the event each request waits for
	 * @param {string[]} slow requests that resolve after everything else settled
	 */
	constructor(after, slow) {
		this.after = after;
		this.slow = slow;
	}

	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			"OrderPlugin",
			(compilation, { normalModuleFactory }) => {
				/** @type {Set<string>} */
				const seen = new Set();
				/** @type {Map<string, (() => void)[]>} */
				const waiting = new Map();
				/**
				 * @param {string} event the event
				 * @returns {void}
				 */
				const emit = (event) => {
					seen.add(event);
					for (const callback of waiting.get(event) || []) callback();
					waiting.delete(event);
				};
				/**
				 * @param {string} event the event
				 * @returns {Promise<void>} resolves once it happened
				 */
				const wait = (event) =>
					new Promise((resolve) => {
						if (seen.has(event)) {
							resolve();
							return;
						}
						waiting.set(event, [...(waiting.get(event) || []), resolve]);
					});
				/**
				 * @param {import("webpack").Module} module the module
				 * @returns {void}
				 */
				const onModule = (module) => {
					if (!/generated\.txt$/.test(module.identifier())) return;
					emit(GENERATED);
				};
				compilation.hooks.succeedModule.tap("OrderPlugin", onModule);
				compilation.hooks.stillValidModule.tap("OrderPlugin", (module) => {
					onModule(module);
					// its loader doesn't run again, so nothing it requests arrives
					for (const event of waiting.keys()) emit(event);
					for (const event of Object.values(this.after)) emit(event);
				});
				normalModuleFactory.hooks.beforeResolve.tapPromise(
					"OrderPlugin",
					async ({ request }) => {
						emit(request);
						const event = this.after[request];
						if (event !== undefined) await wait(event);
						if (this.slow.includes(request)) {
							/** @type {Promise<void>} */
							const delay = new Promise((resolve) => {
								setTimeout(resolve, 100);
							});
							await delay;
						}
					}
				);
			}
		);
	}
}

/**
 * @param {Record<string, string>} after the event each request waits for
 * @param {string[]} slow requests that resolve after everything else settled
 * @returns {import("webpack").Configuration} the configuration
 */
const config = (after, slow) => ({
	module: {
		rules: [
			{
				test: /generated\.txt$/,
				type: "javascript/auto",
				use: require.resolve("./loader")
			},
			{ test: /[\\/]barrel[\\/]/, sideEffects: false }
		]
	},
	plugins: [new OrderPlugin(after, slow)]
});

/** @type {import("webpack").Configuration[]} */
module.exports = [
	// requested after the loader ran the barrel
	config({ "./value": GENERATED, "./other": GENERATED }, []),
	// `b` resolves while the barrel is about to run, and `c` is requested while `b` builds
	config(
		{ "./value": "./a", "./a": "./b", "./other": "./deep", "./deep": "./c" },
		["./b", "./c"]
	)
];
