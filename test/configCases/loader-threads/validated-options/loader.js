"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("schema-utils").Schema} */
const schema = {
	type: "object",
	properties: { name: { type: "string" } },
	additionalProperties: false
};

/** @type {import("../../../../").LoaderDefinition<{ name: string }>} */
module.exports = function loader() {
	const { name } = this.getOptions(schema);
	return `module.exports = ${JSON.stringify({ name, thread: onPoolThread() })};`;
};
