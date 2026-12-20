"use strict";

// Thin wrapper around less-loader. Bun aborts in its node:vm
// SourceTextModule.link() and Deno hard-panics ("Module not found") on
// less-loader's `import("less")`, so on both inject the CJS less to skip the
// dynamic import. On Node it delegates unchanged.
const lessLoader = require("less-loader");

/** @import { Schema } from "schema-utils" */

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader(content) {
	if (process.versions.bun || process.versions.deno) {
		// Make less-loader read the CJS less (skips its crashing `import("less")`).
		const ctx = this;
		const getOptions = ctx.getOptions.bind(ctx);
		ctx.getOptions = /** @type {typeof ctx.getOptions} */ (
			/**
			 * @param {Schema=} schema the options schema, always passed by less-loader
			 * @returns {{ implementation: typeof import("less") }} the options, with the CJS less
			 */
			(schema) => ({
				implementation: require("less"),
				...getOptions(/** @type {Schema} */ (schema))
			})
		);
	}
	return lessLoader.call(this, content);
};
