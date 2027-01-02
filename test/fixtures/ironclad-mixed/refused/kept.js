"use strict";

// What changes an error strict code still has throws, as strict code would not
// see it: each of these is silently kept apart otherwise.

const { fail, failAt, keep, messageOf, renew, reword } = require("../files/keeps");

/**
 * @param {() => unknown} run what throws
 * @returns {Error} what it threw
 */
const caught = (run) => {
	try {
		run();
	} catch (error) {
		return error;
	}
};

/**
 * @param {() => unknown} run what may throw
 * @returns {string} what it does
 */
const show = (run) => {
	try {
		return `gives ${String(run())}`;
	} catch (error) {
		return `${error.name}: ${error.message}`;
	}
};

const loose = Function.prototype;

exports.run = () => {
	const error = caught(fail);
	const placed = caught(failAt);
	const mine = new TypeError("mine");
	const result = [
		show(() => {
			error.message = "new";
		}),
		show(() => {
			error.message += "!";
		}),
		show(() => {
			error.name = "Other";
		}),
		show(() => Reflect.set(error, "message", "new")),
		show(() => Object.assign(error, { message: "new" })),
		show(() => Object.defineProperty(error, "message", { value: "new" })),
		show(() => Object.defineProperty(error, "message", { get: loose })),
		show(() => delete error.message),
		show(() => Object.setPrototypeOf(error, TypeError.prototype)),
		show(() => {
			placed.at = 9;
		}),
		show(() => {
			placed.at++;
		}),
		show(() => delete placed.at),
		show(() => {
			placed.message = "new";
		}),
		show(() => `${error.message} ${error.name} ${placed.at} ${messageOf()}`),
		show(() => {
			placed.extra = 1;
			return placed.extra;
		})
	];
	keep(() => {
		throw mine;
	});
	result.push(
		show(() => {
			mine.message = "new";
		})
	);
	renew();
	result.push(
		show(() => {
			mine.message = "new";
			return mine.message;
		}),
		show(() => {
			error.message = "new";
			return `${error.message} ${messageOf()}`;
		})
	);
	// The other way, where dynamic code has made it read-only.
	const frozen = Object.freeze(caught(fail));
	result.push(
		show(() => reword("other")),
		show(() => `${frozen.message} ${messageOf()}`)
	);
	renew();
	return result;
};
