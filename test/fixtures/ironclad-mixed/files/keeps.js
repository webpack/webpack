/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Mutable } from "../../../../tooling/ironclad/markers" */

class PlaceError extends Error {
	/**
	 * @param {string} message what is wrong
	 * @param {i32} at where
	 */
	constructor(message, at) {
		super(message);
		/** @type {string} */
		this.name = "PlaceError";
		/** @type {i32} */
		this.at = at;
	}

	/**
	 * @param {i32} by how far
	 * @returns {void}
	 */
	move(by) {
		this.at += by;
	}
}

class Keeper {
	constructor() {
		/** @type {Error} */
		this.error = new RangeError("kept");
		/** @type {PlaceError} */
		this.place = new PlaceError("placed", 7);
	}
}

/** @type {Mutable<Keeper>} */
const KEEPER = new Keeper();

/**
 * @returns {void}
 */
const fail = () => {
	throw KEEPER.error;
};

/**
 * @returns {void}
 */
const failAt = () => {
	throw KEEPER.place;
};

/**
 * @returns {void}
 */
const renew = () => {
	KEEPER.error = new RangeError("kept");
	KEEPER.place = new PlaceError("placed", 7);
};

/**
 * @param {() => void} run what may throw
 * @returns {boolean} whether it throws the kept error
 */
const isKept = (run) => {
	try {
		run();
	} catch (error) {
		return error === KEEPER.error;
	}
	return false;
};

/**
 * @param {() => void} run what may throw
 * @returns {i32} where the kept error is when it throws that one, `-1` for another
 */
const keptAt = (run) => {
	try {
		run();
	} catch (error) {
		if (error instanceof PlaceError && error === KEEPER.place) return error.at;
	}
	return -1;
};

/**
 * @param {() => void} run what throws an error to keep
 * @returns {void}
 */
const keep = (run) => {
	try {
		run();
	} catch (error) {
		if (error instanceof Error) KEEPER.error = error;
	}
};

/**
 * @param {string} message what the kept errors say from here on
 * @returns {void}
 */
const reword = (message) => {
	KEEPER.error.message = message;
	KEEPER.place.message = `${message}!`;
	KEEPER.place.name = "Moved";
};

/**
 * @returns {i32} where the kept error was, which it is past by now
 */
const advance = () => {
	const before = KEEPER.place.at++;
	KEEPER.place.move(10);
	return before;
};

/**
 * @param {() => void} run what may throw
 * @returns {void}
 */
const prefixed = (run) => {
	try {
		run();
	} catch (error) {
		if (!(error instanceof Error)) throw error;
		/** @type {Mutable<Error>} */
		const own = error;
		own.message = `in strict code: ${own.message}`;
		throw own;
	}
};

/**
 * @returns {string} what the kept error says
 */
const messageOf = () => KEEPER.error.message;

module.exports = {
	PlaceError,
	advance,
	fail,
	failAt,
	isKept,
	keep,
	keptAt,
	messageOf,
	prefixed,
	renew,
	reword
};
