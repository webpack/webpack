/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The promises rejected with nothing that takes the reason: once the jobs that
 * could still take it have run, each is an error nothing caught.
 */

const { Error, showPlain } = require("./errors");
const { hasUnhandled, takeUnhandled } = require("./promises");

const CLASS_ERROR = 3;

/**
 * @param {unknown} reason what a promise was rejected with
 * @returns {unknown} the error it ends the program with
 */
const errorOf = (reason) => {
	if (runtime.isObject(reason) && runtime.classOf(reason) === CLASS_ERROR) {
		return reason;
	}
	const error = new Error(
		`This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason "${showPlain(reason)}".`
	);
	error.name = "UnhandledPromiseRejection";
	error.code = "ERR_UNHANDLED_REJECTION";
	return error;
};

/**
 * Tells what the program has for them, or throws the first.
 * @returns {void}
 */
const report = () => {
	const promises = takeUnhandled();
	for (let i = 0; i < promises.length; i++) {
		const reason = runtime.dataOf(promises[i]);
		const uncaught = runtime.UNCAUGHT();
		if (
			uncaught === undefined ||
			!uncaught(reason, "unhandledRejection", promises[i])
		) {
			throw errorOf(reason);
		}
	}
	const runJobs = runtime.RUN_JOBS();
	runJobs(undefined);
};

const runTimers = runtime.RUN_TIMERS();
runtime.RUN_TIMERS((isDue) => {
	if (isDue) {
		while (hasUnhandled()) report();
	}
	const wait = runTimers(isDue);
	return hasUnhandled() ? 0 : wait;
});
