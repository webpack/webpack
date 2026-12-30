/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `dns`, only `lookup`: the addresses the system knows a name by.
 */

const { checkFunction, checkString } = require("./errors");
const { errorFrom, follow } = require("./handles");
const { isIP } = require("./net");
const { nextTick } = require("./process");
const { LOOK_UP, askValue } = require("./system");

/**
 * @param {string} host a name
 * @param {number | object | Function} given the options, or a family of addresses
 * @param {Function=} last what is told
 * @returns {void}
 */
const lookup = (host, given, last) => {
	const callback = typeof given === "function" ? given : last;
	const options =
		typeof given === "number"
			? { family: given }
			: typeof given === "function" || !given
				? {}
				: { ...given };
	checkFunction(callback, "callback");
	if (host) checkString(host, "hostname");
	const { all = false } = options;
	const family = isIP(host);
	if (!host || family) {
		const address = host || null;
		nextTick(() => {
			if (all) callback(null, address ? [{ address, family }] : []);
			else callback(null, address, family || (options.family === 6 ? 6 : 4));
		});
		return;
	}
	const id = askValue(
		LOOK_UP,
		{
			host,
			options: {
				family: options.family,
				hints: options.hints,
				order: options.order,
				verbatim: options.verbatim
			}
		},
		"dns.lookup"
	);
	follow(id, (kind, about) => {
		if (kind !== "lookup") return;
		if (about.error !== undefined) callback(errorFrom(about.error));
		else if (all) callback(null, about.addresses);
		else callback(null, about.addresses[0].address, about.addresses[0].family);
	});
};
Object.defineProperty(lookup, Symbol.for("nodejs.util.promisify.custom"), {
	value: (/** @type {string} */ host, /** @type {object=} */ options) =>
		new Promise((resolve, reject) => {
			lookup(host, options || {}, (error, address, family) => {
				if (error) reject(error);
				else if (options && options.all) resolve(address);
				else resolve({ address, family });
			});
		})
});

module.exports = {
	ADDRCONFIG: 32,
	ALL: 16,
	V4MAPPED: 8,
	NOTFOUND: "ENOTFOUND",
	lookup,
	promises: { lookup: lookup[Symbol.for("nodejs.util.promisify.custom")] }
};
