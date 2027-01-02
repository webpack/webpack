/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { f64, i32 } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {(value: i32) => i32} Run */

class Failure extends Error {
	/**
	 * @param {string} message what went wrong
	 * @param {i32} at where
	 * @param {string | null} file in which file
	 */
	constructor(message, at, file) {
		super(`${message} at ${at}`);
		/** @type {i32} */
		this.at = at;
		this.name = "Failure";
		/** @type {string | null} */
		this.file = file;
		/** @type {boolean} */
		this.isLate = at > 10;
	}
}

class DeepFailure extends Failure {
	/**
	 * @param {i32} at where
	 */
	constructor(at) {
		super("deep", at, "deep.js");
		this.name = "DeepFailure";
		/** @type {f64} */
		this.half = at / 2;
	}
}

// No dynamic file has this one by its name.
class Hidden extends SyntaxError {
	/**
	 * @param {i32} line where
	 */
	constructor(line) {
		super("hidden");
		/** @type {i32} */
		this.line = line;
	}
}

/**
 * @param {i32} kind which error
 * @returns {i32} nothing
 */
const fail = (kind) => {
	if (kind === 0) throw new Failure("plain", 3, null);
	if (kind === 1) throw new Failure("late", 30, "a.js");
	if (kind === 2) throw new DeepFailure(7);
	if (kind === 3) throw new Hidden(5);
	throw new Error("other");
};

/**
 * @param {Run} run what may throw
 * @returns {string} what strict code knows of that
 */
const caughtBy = (run) => {
	try {
		return String(run(1));
	} catch (err) {
		if (err instanceof DeepFailure) {
			return `deep ${err.name} ${err.message} ${err.at} ${err.half}`;
		}
		if (err instanceof Failure) {
			const { file } = err;
			return `failure ${err.name} ${err.message} ${err.at} ${file === null ? "none" : file} ${err.isLate}`;
		}
		if (err instanceof Hidden) return `hidden ${err.message} ${err.line}`;
		return `error ${err.name} ${err.message}`;
	}
};

/**
 * @param {Run} run what may throw
 * @returns {i32} what it returns
 */
const passedBy = (run) => {
	try {
		return run(2);
	} catch (err) {
		if (err instanceof Hidden) return err.line;
		throw err;
	}
};

module.exports = { DeepFailure, Failure, caughtBy, fail, passedBy };
