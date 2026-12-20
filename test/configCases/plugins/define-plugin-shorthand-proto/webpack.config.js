"use strict";

const { DefinePlugin } = require("../../../../");

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	// code definition
	{ plugins: [new DefinePlugin({ ["__proto__"]: "({ defined: true })" })] },
	// object definition
	{ plugins: [new DefinePlugin({ ["__proto__"]: { defined: true } })] }
];
