/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * @param {() => void} run what may throw
 * @param {() => void} clean runs after it, and what it throws is left out
 * @returns {void}
 */
const cleaned = (run, clean) => {
	try {
		run();
	} catch (error) {
		try {
			clean();
		} catch (_err) {
			// The first one goes on.
		}
		throw error;
	}
};

module.exports = { cleaned };
