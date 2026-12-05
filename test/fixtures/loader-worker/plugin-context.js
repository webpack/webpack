"use strict";

/** @type {import("../../../").LoaderDefinition<{ read: string }>} */
module.exports = function (source) {
	const { read } = this.getOptions();
	const context = /** @type {Record<string | symbol, unknown>} */ (
		/** @type {unknown} */ (this)
	);
	// A plugin's symbol: this thread's own, matched to the main thread's by description
	const value = read === "symbol" ? context[Symbol("plugin-api")] : context[read];
	return `${source}:${
		typeof value === "function" ? String(value()) : JSON.stringify(value)
	}`;
};
