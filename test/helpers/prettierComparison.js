"use strict";

const { createHash } = require("crypto");

/** @typedef {{ kind: "code" | "refused" | "failed", text: string }} Outcome */
/** @typedef {{ sha256: string, why: string }} Difference */

/**
 * @param {Outcome} webpack webpack's outcome
 * @param {Outcome} prettier Prettier's outcome
 * @returns {boolean} whether both printed identical bytes or refused the input
 */
const agree = (webpack, prettier) =>
	(webpack.kind === "refused" && prettier.kind === "refused") ||
	(webpack.kind === "code" &&
		prettier.kind === "code" &&
		webpack.text === prettier.text);

/**
 * Include the input and both complete outcomes; no whitespace is normalized.
 * @param {string} key fixture and print settings
 * @param {string} source original input
 * @param {Outcome} webpack webpack's outcome
 * @param {Outcome} prettier Prettier's outcome
 * @returns {string} exact comparison digest
 */
const digest = (key, source, webpack, prettier) =>
	createHash("sha256")
		.update(JSON.stringify([key, source, webpack, prettier]))
		.digest("hex");

/**
 * @param {string} key fixture and print settings
 * @param {string} source original input
 * @param {Outcome} webpack webpack's outcome
 * @param {Outcome} prettier Prettier's outcome
 * @param {Difference | undefined} expected recorded difference
 * @returns {boolean} whether the printers agree
 */
const compare = (key, source, webpack, prettier, expected) => {
	if (webpack.kind === "failed" || prettier.kind === "failed") {
		throw new Error(
			`${key}: formatter failure\nWebpack: ${webpack.text}\nPrettier: ${prettier.text}`
		);
	}
	if (agree(webpack, prettier)) {
		if (expected !== undefined) {
			throw new Error(`${key}: stale Prettier difference; the printers agree`);
		}
		return true;
	}
	if (expected === undefined) {
		throw new Error(`${key}: new Prettier difference`);
	}
	if (expected.why.trim() === "") {
		throw new Error(`${key}: the Prettier difference needs an explanation`);
	}
	if (expected.sha256 !== digest(key, source, webpack, prettier)) {
		throw new Error(`${key}: changed Prettier difference; review both outputs`);
	}
	return false;
};

/**
 * @param {Error} error a formatter's exception
 * @returns {Outcome} a refusal, or a separately recorded internal failure
 */
const failure = (error) => ({
	kind: error.name === "SyntaxError" ? "refused" : "failed",
	text: `${error.name}: ${error.message}`
});

module.exports = { agree, compare, digest, failure };
