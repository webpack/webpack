/** @ironclad dynamic */

"use strict";

// What does not fit a strict type is thrown as a `TypeError`, by a message
// Node.js never gives: run compiled alone. Each function's outcome is beside it.

const { gcd, flip, not, mean } = require("../files/numbers");
const { join, lengthOf, ended } = require("../files/texts");
const { caught, mistyped } = require("../files/calls");

exports.run = () =>
	[
		() => gcd(1.5, 2),
		() => gcd("4", 2),
		() => gcd(4),
		() => gcd(4, 4294967296),
		() => gcd(NaN, 1),
		() => gcd(4, null),
		() => gcd({}, 1),
		() => gcd(-0, 6),
		() => flip(256),
		() => flip(-1),
		() => not(0),
		() => mean("1", 2),
		() => mean(true, 2),
		() => join("a", 1),
		() => join(Symbol("s"), ""),
		() => lengthOf(undefined),
		() => ended("a", null),
		() => mistyped("text"),
		() => mistyped("half"),
		() => mistyped("none"),
		() => caught("half")
	].map((call) => {
		try {
			return call();
		} catch (err) {
			return `${err.name}: ${err.message}`;
		}
	});
