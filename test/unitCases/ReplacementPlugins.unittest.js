"use strict";

const {
	AsyncSeriesBailHook,
	AsyncSeriesWaterfallHook,
	SyncHook
} = require("tapable");
const NormalModuleReplacementPlugin = require("../../lib/resolve/NormalModuleReplacementPlugin");
const ContextReplacementPlugin = require("../../lib/context/ContextReplacementPlugin");

/** @import Compiler from "../../lib/Compiler" */
/** @import NormalModuleFactory, { ResolveData } from "../../lib/module/NormalModuleFactory" */
/**
 * @import ContextModuleFactory, {
 * 	AfterContextResolveData
 * } from "../../lib/context/ContextModuleFactory"
 */

const UNC_FILE = "\\\\server\\share\\replacement.js";
const UNC_DIRECTORY = "\\\\server\\share\\replacement";

describe("replacement plugins", () => {
	it("keeps an absolute UNC normal-module replacement", () => {
		// only the hooks the plugin taps
		const normalModuleFactory = /** @type {NormalModuleFactory} */ ({
			hooks: {
				beforeResolve: new AsyncSeriesBailHook(["resolveData"]),
				afterResolve: new AsyncSeriesBailHook(["resolveData"])
			}
		});
		const compiler = /** @type {Compiler} */ ({
			hooks: { normalModuleFactory: new SyncHook(["normalModuleFactory"]) },
			inputFileSystem: {}
		});
		new NormalModuleReplacementPlugin(/original\.js$/, UNC_FILE).apply(
			compiler
		);
		compiler.hooks.normalModuleFactory.call(normalModuleFactory);
		const result = /** @type {ResolveData} */ ({
			createData: { resource: "/source/original.js" }
		});

		// the plugin taps synchronously, so the hook runs to completion here
		normalModuleFactory.hooks.afterResolve.callAsync(result, () => {});

		expect(result.createData.resource).toBe(UNC_FILE);
	});

	it("keeps an absolute UNC context replacement", () => {
		// only the hooks the plugin taps
		const contextModuleFactory = /** @type {ContextModuleFactory} */ ({
			hooks: {
				beforeResolve: new AsyncSeriesWaterfallHook(["data"]),
				afterResolve: new AsyncSeriesWaterfallHook(["data"])
			}
		});
		const compiler = /** @type {Compiler} */ ({
			hooks: { contextModuleFactory: new SyncHook(["contextModuleFactory"]) },
			inputFileSystem: {}
		});
		new ContextReplacementPlugin(/original$/, UNC_DIRECTORY).apply(compiler);
		compiler.hooks.contextModuleFactory.call(contextModuleFactory);
		/** @type {Pick<AfterContextResolveData, "resource" | "dependencies">} */
		const resolved = { resource: "/source/original", dependencies: [] };
		// only what the plugin reads
		const result = /** @type {AfterContextResolveData} */ (resolved);

		// the plugin taps synchronously, so the hook runs to completion here
		contextModuleFactory.hooks.afterResolve.callAsync(result, () => {});

		expect(result.resource).toBe(UNC_DIRECTORY);
	});

	it("keeps an absolute UNC context replacement from a callback", () => {
		// only the hooks the plugin taps
		const contextModuleFactory = /** @type {ContextModuleFactory} */ ({
			hooks: {
				beforeResolve: new AsyncSeriesWaterfallHook(["data"]),
				afterResolve: new AsyncSeriesWaterfallHook(["data"])
			}
		});
		const compiler = /** @type {Compiler} */ ({
			hooks: { contextModuleFactory: new SyncHook(["contextModuleFactory"]) },
			inputFileSystem: {}
		});
		new ContextReplacementPlugin(/original$/, (result) => {
			if ("resource" in result) result.resource = UNC_DIRECTORY;
		}).apply(compiler);
		compiler.hooks.contextModuleFactory.call(contextModuleFactory);
		/** @type {Pick<AfterContextResolveData, "resource" | "dependencies">} */
		const resolved = { resource: "/source/original", dependencies: [] };
		// only what the plugin reads
		const result = /** @type {AfterContextResolveData} */ (resolved);

		// the plugin taps synchronously, so the hook runs to completion here
		contextModuleFactory.hooks.afterResolve.callAsync(result, () => {});

		expect(result.resource).toEqual([UNC_DIRECTORY]);
	});
});
