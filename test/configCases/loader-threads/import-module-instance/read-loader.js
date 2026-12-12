"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @typedef {string | number | boolean | string[] | null} Read */

/**
 * What the main-thread retry checks on each import, which a clone would change.
 * @type {Record<string, (value: never) => Read>}
 */
const READ = {
	point: (/** @type {{ read: () => number }} */ value) => value.read(),
	bytes: (/** @type {Set<Map<string, Buffer>>} */ value) =>
		Buffer.isBuffer([...value][0].get("bytes")),
	nested: (/** @type {{ bytes: Buffer }} */ value) =>
		Buffer.isBuffer(value.bytes),
	registry: (/** @type {Map<string, string>} */ value) =>
		value.constructor.name,
	bag: (/** @type {Set<string>} */ value) => value.constructor.name,
	coded: (/** @type {Error & { code: string }} */ value) => value.code,
	hidden: (/** @type {Error & { code: string }} */ value) => value.code,
	caused: (/** @type {Error & { cause: string }} */ value) => value.cause,
	custom: (/** @type {Error} */ value) => value.constructor.name,
	pattern: (/** @type {RegExp} */ value) => value.lastIndex,
	empty: (/** @type {Record<string, never>} */ value) =>
		Object.getPrototypeOf(value),
	list: (/** @type {string[]} */ value) => value.constructor.name,
	getter: (/** @type {Record<string, never>} */ value) => Object.keys(value)
};

/**
 * @param {string} name the module to import
 * @returns {import("../../../../").LoaderDefinition} a loader importing it
 */
module.exports = (name) =>
	async function readLoader() {
		const value = /** @type {never} */ (
			await this.importModule(`./${name}.js`)
		);
		return `module.exports = ${JSON.stringify({
			thread: onPoolThread(),
			read: READ[name](value)
		})};`;
	};
