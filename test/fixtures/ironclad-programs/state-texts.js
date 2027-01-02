/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Mutable } from "../../../tooling/ironclad/markers" */

class Keeper {
	constructor() {
		/** @type {Error} */
		this.error = new RangeError("kept");
		/** @type {string} */
		this.text = "";
	}
}

/** @type {Mutable<Keeper>} */
const KEEPER = new Keeper();

/**
 * @param {string} text what to keep
 * @returns {void}
 */
const keepText = (text) => {
	KEEPER.text = text;
};

/**
 * @param {string} message what the kept error says
 * @returns {void}
 */
const keepError = (message) => {
	KEEPER.error = new TypeError(message);
};

/**
 * @returns {string} the kept text, which the module still has
 */
const textOf = () => KEEPER.text;

/**
 * @returns {string} what the kept error says, which it still has
 */
const messageOf = () => KEEPER.error.message;

/**
 * Lets go of both.
 * @returns {void}
 */
const clear = () => {
	KEEPER.text = "";
	KEEPER.error = new RangeError("kept");
};

module.exports = { clear, keepError, keepText, messageOf, textOf };
