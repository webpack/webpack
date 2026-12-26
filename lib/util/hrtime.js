/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const HAS_NODE_API = require("./hasNodeApi");

/** @typedef {[number, number]} HighResolutionTime seconds and nanoseconds */

/**
 * Reads a high-resolution time as `process.hrtime()` does, or the time elapsed since `previous`.
 * Uses `process.hrtime()` with the Node.js API; elsewhere `performance.now()`, else `Date.now()`.
 * @type {(previous?: HighResolutionTime) => HighResolutionTime}
 */
const hrtime = HAS_NODE_API
	? (previous) => process.hrtime(previous)
	: (previous) => {
			const milliseconds =
				// eslint-disable-next-line n/no-unsupported-features/node-builtins
				typeof performance !== "undefined" ? performance.now() : Date.now();
			let seconds = Math.floor(milliseconds / 1000);
			let nanoseconds = Math.round((milliseconds - seconds * 1000) * 1e6);
			if (nanoseconds === 1e9) {
				seconds++;
				nanoseconds = 0;
			}
			if (previous) {
				seconds -= previous[0];
				nanoseconds -= previous[1];
				if (nanoseconds < 0) {
					seconds--;
					nanoseconds += 1e9;
				}
			}
			return [seconds, nanoseconds];
		};

module.exports = hrtime;
