"use strict";

// Numbers and one string, `3 | 5 | 2015 | "latest"`: an `f64` whose string
// is a NaN of its own, as the JavaScript parser's `ecmaVersion` is.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @typedef {3 | 5 | 6 | 2015 | 2016 | "latest"} Edition */

/**
 * @typedef {object} EditionOptions
 * @property {Edition=} edition which edition
 * @property {((edition: i32) => void)=} report told the edition read
 */

/**
 * @param {Edition} edition an edition
 * @returns {i32} its number: a year's counted from 2009, the latest 100
 */
const editionNumber = (edition) => {
	if (edition === "latest") return 100;
	return edition >= 2015 ? edition - 2009 : edition;
};

/**
 * @param {i32} year a year, or 0 for the latest
 * @returns {i32} the edition it names
 */
function editionOf(year) {
	/** @type {Edition} */
	let edition = "latest";
	if (year !== 0) edition = /** @type {Edition} */ (year);
	return editionNumber(edition);
}

/**
 * @param {EditionOptions=} options what to read
 * @returns {i32} the edition the options give, the latest when they give none
 */
const fromOptions = (options = {}) =>
	editionNumber(options.edition === undefined ? "latest" : options.edition);

/**
 * @param {i32} year a year
 * @returns {string} the edition read with no options, and of the year
 */
function editions(year) {
	return `${fromOptions()}:${editionOf(year)}`;
}

module.exports = { editionOf, editions };
