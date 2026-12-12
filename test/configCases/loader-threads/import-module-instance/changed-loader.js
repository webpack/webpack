"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @typedef {{ value: never, read: (value: never) => string | number | boolean | string[] | null }} Changed */

const NAMES = [
	"point",
	"bytes",
	"registry",
	"bag",
	"coded",
	"custom",
	"pattern",
	"empty",
	"list",
	"getter"
];

/** @type {import("../../../../").LoaderDefinition} */
module.exports = async function () {
	/** @type {Record<string, string | number | boolean | string[] | null>} */
	const read = {};
	for (const name of NAMES) {
		// Each import that a clone would change is reported, then the next runs
		try {
			const { value, read: readValue } = /** @type {Changed} */ (
				await this.importModule(`./${name}.js`)
			);
			read[name] = readValue(value);
		} catch (_err) {
			read[name] = "thread";
		}
	}
	return `module.exports = ${JSON.stringify({ thread: onPoolThread(), read })};`;
};
