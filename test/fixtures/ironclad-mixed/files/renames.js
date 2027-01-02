/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Mutable } from "../../../../tooling/ironclad/ironclad" */

/**
 * @param {() => void} run what may throw
 * @returns {void}
 */
const named = (run) => {
	try {
		run();
	} catch (error) {
		if (!(error instanceof Error)) throw error;
		/** @type {Mutable<Error>} */
		const own = error;
		own.message = "named";
		throw own;
	}
};

module.exports = { named };
