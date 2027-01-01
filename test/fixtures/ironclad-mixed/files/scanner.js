"use strict";

/** @import { ScanOptions } from "./switches" */

const { scan } = require("./switches");

/**
 * @param {string} text a text
 * @param {ScanOptions} options how to read it
 * @returns {string} what it read
 */
function scanAll(text, options) {
	return scan(text, options);
}

module.exports = { scanAll };
