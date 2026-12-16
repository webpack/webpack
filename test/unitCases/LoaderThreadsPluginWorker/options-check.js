"use strict";

/** @type {import("schema-utils").Schema} */
const schema = {
	type: "object",
	properties: { name: { type: "string" } },
	additionalProperties: false
};

/** @type {import("../../../").LoaderDefinition} */
module.exports = function (source) {
	let checkRan = false;
	let checkError = "none";
	try {
		this.getOptions(schema, undefined, () => {
			checkRan = true;
			throw new Error("custom check ran");
		});
	} catch (error) {
		checkError = error instanceof Error ? error.message : String(error);
	}

	return `${String(source)}:${checkRan}:${checkError}`;
};
