"use strict";

const { gcd } = require("./strict.ts");
const values = require("./dynamic");

module.exports = {
	twice: (a) => gcd(a, a) * 2,
	reads: () => [values.shown(1), values.default]
};
