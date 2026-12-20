"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("schema-utils").Schema} */
const schema = {
	type: "object",
	properties: { name: { type: "string" } },
	additionalProperties: false
};

/**
 * @type {import("../../../../").LoaderDefinition<{ name?: string | number }>}
 * @returns {string} module source
 */
module.exports = function loader() {
	const options = /** @type {{ name?: string | number }} */ (
		this.getOptions(schema)
	);
	const initialName = options.name;

	try {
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

		options.name = 1;
		let mutationRejected = false;
		try {
			this.getOptions(schema);
		} catch (error) {
			mutationRejected =
				error instanceof Error &&
				/options\.name should be a string/.test(error.message);
		}

		let permissiveCheckRan = false;
		let permissiveCheckAccepted = false;
		try {
			// The second argument is a check, as loaders such as less-loader pass it.
			this.getOptions(schema, () => {
				permissiveCheckRan = true;
				return true;
			});
			permissiveCheckAccepted = true;
		} catch (_err) {
			// The check is expected to accept the invalid options.
		}

		let noCheckRejected = false;
		try {
			this.getOptions(schema);
		} catch (error) {
			noCheckRejected =
				error instanceof Error &&
				/options\.name should be a string/.test(error.message);
		}

		return `module.exports = ${JSON.stringify({
			initialName,
			checkRan,
			checkError,
			mutationRejected,
			permissiveCheckRan,
			permissiveCheckAccepted,
			noCheckRejected,
			thread: onPoolThread()
		})};`;
	} finally {
		options.name = initialName;
	}
};
