/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What goes on by itself: processes, sockets, servers and watchers, which the
 * host has and tells the events of.
 */

const { abortError } = require("./errors");
const {
	CONTROL,
	NEXT_EVENT,
	WRITE_HANDLE,
	ask,
	askValue,
	give
} = require("./system");

/**
 * What runs for each event of a handle: what happened, what goes with it, and
 * the bytes that were read.
 * @typedef {(kind: string, about: EXPECTED_ANY, bytes: Uint8Array) => void} Handler
 */

/** @type {Map<string, Handler>} */
const handlers = new Map();

/**
 * Runs the handlers of all that happened.
 * @returns {boolean} whether the program was told that nothing is left to do
 */
const deliver = () => {
	let isEnding = false;
	for (;;) {
		const event = ask(NEXT_EVENT, "");
		if (typeof event === "number" || event.length === 0) return isEnding;
		const end = event.indexOf(10);
		const [id, kind, about] = JSON.parse(
			runtime.readUtf8(event, 0, end, false)
		);
		const handler = handlers.get(id);
		if (kind === "close") handlers.delete(id);
		else if (kind === "beforeExit") isEnding = true;
		if (handler === undefined) continue;
		handler(kind, about, event.subarray(end + 1));
		// The intrinsic: others may have put theirs before it.
		const runJobs = runtime.RUN_JOBS();
		runJobs(undefined);
	}
};

const runTimers = runtime.RUN_TIMERS();
// What `beforeExit` starts runs in a turn of its own, even when it is due already.
runtime.RUN_TIMERS((isDue) => runTimers(isDue && !deliver()));

/**
 * @param {string} id a handle's number
 * @param {Handler} handler what runs for its events
 * @returns {void}
 */
const follow = (id, handler) => {
	const context = runtime.ASYNC_CONTEXT();
	handlers.set(id, (kind, about, bytes) => {
		runtime.ASYNC_CONTEXT(context);
		handler(kind, about, bytes);
		runtime.ASYNC_CONTEXT(undefined);
	});
};

/**
 * @param {number} what one of the questions that start a handle
 * @param {unknown} request what it is given
 * @param {string} name what fails when the host has none of it
 * @param {Handler} handler what runs for its events
 * @returns {string} its number
 */
const open = (what, request, name, handler) => {
	const id = askValue(what, request, name);
	follow(id, handler);
	return id;
};

/**
 * @param {string} id a handle's number
 * @param {string} what what is done with it: `pause`, `resume`, `refer`, `close`, `end`, `set` or `kill`
 * @param {string=} value what goes with that
 * @returns {Uint8Array | number} the host's answer
 */
const control = (id, what, value = "") =>
	ask(CONTROL, `${id}\0${what}\0${value}`);

/**
 * @param {{ message: string, code?: string }} about an error, as the host tells it
 * @returns {Error} the error
 */
const errorFrom = ({ message, ...rest }) => {
	const error = new Error(message);
	for (const name of Object.keys(rest)) {
		if (rest[name] !== undefined) error[name] = rest[name];
	}
	return error;
};

/**
 * Has a stream read from and write to a handle.
 * @param {object} stream a stream
 * @param {string} id the handle's number
 * @returns {{ handle: Handler, read: () => void, write: (bytes: Uint8Array, callback: (error?: Error) => void) => void, end: (callback: (error?: Error) => void) => void }} what its methods call
 */
const streamOf = (stream, id) => {
	let isPaused = false;
	let isClosed = false;
	/** @type {((error?: Error) => void) | undefined} */
	let written;
	/** @type {((error?: Error) => void) | undefined} */
	let ended;
	const settle = (/** @type {Error | undefined} */ error) => {
		const [first, second] = [written, ended];
		written = undefined;
		ended = undefined;
		if (first !== undefined) first(error);
		if (second !== undefined) second(error);
	};
	return {
		handle(kind, about, bytes) {
			if (kind === "data") {
				if (stream.push(bytes) || isPaused) return;
				isPaused = true;
				control(id, "pause");
			} else if (kind === "end") {
				stream.push(null);
			} else if (kind === "written") {
				const callback = written;
				written = undefined;
				if (callback !== undefined) {
					callback(about === null ? undefined : errorFrom(about));
				}
			} else if (kind === "ended") {
				const callback = ended;
				ended = undefined;
				if (callback !== undefined) callback();
			} else if (kind === "error") {
				const error = errorFrom(about);
				if (written === undefined && ended === undefined) {
					stream.destroy(error);
				} else {
					settle(error);
				}
			} else if (kind === "close") {
				isClosed = true;
				if (written || ended) {
					settle(stream.destroyed ? abortError() : undefined);
				}
			}
		},
		read() {
			if (!isPaused) return;
			isPaused = false;
			control(id, "resume");
		},
		write(bytes, callback) {
			written = callback;
			if (give(WRITE_HANDLE, id, bytes) >= 0) return;
			written = undefined;
			const error = new Error("write EPIPE");
			error.errno = -32;
			error.code = "EPIPE";
			error.syscall = "write";
			callback(error);
		},
		end(callback) {
			ended = callback;
			if (!isClosed && typeof control(id, "end") !== "number") return;
			ended = undefined;
			callback();
		}
	};
};

module.exports = { control, errorFrom, follow, open, streamOf };
