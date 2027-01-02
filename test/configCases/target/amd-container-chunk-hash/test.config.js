"use strict";

const fs = require("fs");

const findOutputFiles = require("../../../helpers/findOutputFiles");

/** @import { Configuration } from "../../../../" */

const LABELS = ["named-a", "named-b", "require-a", "require-b"];

/**
 * Extracts the `[chunkhash]` segment from the emitted file for `label`.
 * @param {string[]} files emitted filenames
 * @param {string} label filename prefix
 * @returns {string} extracted chunkhash
 */
const getChunkHash = (files, label) => {
	const match = new RegExp(`^${label}\\.([a-f0-9]+)\\.js$`);
	const file = files.find((f) => match.test(f));
	expect(file).toBeDefined();
	return /** @type {RegExpExecArray} */ (
		match.exec(/** @type {string} */ (file))
	)[1];
};

module.exports = {
	/**
	 * @param {number} i configuration index
	 * @param {Configuration} options configuration
	 * @returns {string} emitted bundle filename
	 */
	findBundle(i, options) {
		return findOutputFiles(
			options,
			new RegExp(`^${LABELS[i]}\\.[a-f0-9]+\\.js$`)
		)[0];
	},
	/**
	 * @param {Configuration[]} configurations configurations
	 * @returns {void}
	 */
	afterExecute(configurations) {
		const outputPath = /** @type {string} */ (
			/** @type {NonNullable<Configuration["output"]>} */ (
				configurations[0].output
			).path
		);
		const files = fs.readdirSync(outputPath);

		expect(getChunkHash(files, "named-a")).not.toBe(
			getChunkHash(files, "named-b")
		);
		expect(getChunkHash(files, "require-a")).not.toBe(
			getChunkHash(files, "require-b")
		);
	}
};
