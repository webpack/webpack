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
	 * Records the call while deprecations are intercepted.
	 * @returns {boolean} true when it was recorded, so `fn` runs without a warning
	 */
	const record = () => {
		if (!interception) return false;
		interception.set(`${_code}: ${message}`, {
			code: /** @type {string} */ (_code),
			message,
			stack: /** @type {string} */ (new Error(message).stack)
		});
		return true;
	};

	// A proxy keeps `fn`'s own type, which a wrapper function can't be declared
	// as; deprecated constructors are called with `new`, so it traps both
	return new Proxy(fn, {
		apply(target, thisArg, args) {
			return Reflect.apply(record() ? target : original, thisArg, args);
		},
		construct(target, args, newTarget) {
			return Reflect.construct(record() ? target : original, args, newTarget);
		}
	});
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
