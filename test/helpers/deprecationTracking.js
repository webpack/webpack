/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const util = require("util");

/** @type {undefined | Map<string, { code: string, message: string, stack: string }>} */
let interception;

const originalDeprecate = util.deprecate;

/** @type {typeof util.deprecate} */
util.deprecate = (fn, message, _code) => {
	const original = originalDeprecate(fn, message, _code);

	/**
	 * @this {unknown} whatever the deprecated function is called on
	 * @param {unknown[]} args its arguments
	 * @returns {unknown} what it returns
	 */
	function deprecate(...args) {
		if (interception) {
			interception.set(`${_code}: ${message}`, {
				code: /** @type {string} */ (_code),
				message,
				stack: /** @type {string} */ (new Error(message).stack)
			});
			return fn.apply(this, args);
		}

		return original.apply(this, args);
	}
	// `deprecate` stands in for `fn`, whose generic type it cannot be declared as
	return /** @type {typeof fn} */ (/** @type {unknown} */ (deprecate));
};

// util is shared by every test file in a jest worker: restore it, or each
// file's wrapper keeps the previous file's whole environment alive.
afterAll(() => {
	util.deprecate = originalDeprecate;
});

/**
 * @returns {() => { code: string, message: string, stack: string }[]} result
 */
module.exports.start = () => {
	interception = new Map();

	return () => {
		const map = interception;
		interception = undefined;
		return [...(map || [])]
			.sort(([a], [b]) => {
				if (a < b) return -1;
				if (a > b) return 1;
				return 0;
			})
			.map(([_key, data]) => data);
	};
};
