"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	{ optimization: { minimize: false } },
	{ mode: "production", optimization: { minimize: true } }
];
