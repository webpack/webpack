"use strict";

const webpack = require("../../../../");

const PLUGIN_NAME = "WorkerGlobalEntriesPlugin";

// What a dev server does with the hook: every global entry it added to the
// page (the client and the HMR entry) goes into each worker as well.
class WorkerGlobalEntriesPlugin {
	/**
	 * @param {import("../../../../").Compiler} compiler compiler
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			webpack.dependencies.WorkerAndWorkletPlugin.getCompilationHooks(
				compilation
			).additionalEntries.tap(PLUGIN_NAME, (requests) => [
				...requests,
				...compilation.globalEntry.dependencies.map(
					(dependency) =>
						/** @type {import("../../../../").dependencies.EntryDependency} */
						(dependency).request
				)
			]);
		});
	}
}

/** @type {import("../../../../").Configuration} */
module.exports = {
	plugins: [new WorkerGlobalEntriesPlugin()]
};
