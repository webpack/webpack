/** @import { Schema } from "schema-utils" */

const schema = /** @type {Schema} */ (require("./loader-2.options.json"));

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	const options = this.getOptions(schema);

	const json = JSON.stringify(options)
		.replace(/\u2028/g, "\\u2028")
		.replace(/\u2029/g, "\\u2029");

	return `module.exports = ${json}`;
};
