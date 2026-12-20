"use strict";

const check = require("./check");

/** @import { Schema } from "schema-utils" */

const schema = /** @type {Schema} */ (require("./loader.options.json"));

// Names itself in the errors rather than by the schema title
/** @type {import("../../../../").LoaderDefinition<{ name: string }>} */
module.exports = function namedLoader() {
	const options = this.getOptions(
		schema,
		{ name: "Named Loader", baseDataPath: "query" },
		check
	);

	return `module.exports = ${JSON.stringify(options)}`;
};
