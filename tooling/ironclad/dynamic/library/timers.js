/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The timers: a list the host is told the next one of, and runs when it is due.
 */

const { defineGlobal } = require("./define");
const { TypeError, show } = require("./errors");

/**
 * @typedef {object} Timer
 * @property {number} id its number
 * @property {number} due when it runs
 * @property {number} every how long until it runs again, `-1` for once
 * @property {Function} callback what it runs
 * @property {unknown[]} args with what
 * @property {Timer | undefined} next the timer after it
 */

let first;
let count = 0;
// Which one is running, `0` once that is cleared.
let running = 0;

/**
 * @param {Timer} timer a timer, which goes after those due no later
 * @returns {void}
 */
const insert = (timer) => {
	if (first === undefined || first.due > timer.due) {
		timer.next = first;
		first = timer;
		return;
	}
	let before = first;
	while (before.next !== undefined && before.next.due <= timer.due) {
		before = before.next;
	}
	timer.next = before.next;
	before.next = timer;
};

/**
 * @param {unknown} callback what the timer runs
 * @param {number} least the shortest wait
 * @param {unknown} delay how long to wait
 * @param {boolean} isRepeated whether it runs again and again
 * @param {unknown[]} args what the callback is given
 * @returns {number} the timer's number
 */
const start = (callback, least, delay, isRepeated, args) => {
	if (typeof callback !== "function") {
		throw new TypeError(
			`The "callback" argument must be of type function. Received ${show(callback)}`
		);
	}
	const asked = delay === undefined ? least : runtime.toNumber(delay);
	// As a browser and Node.js do, one out of range does not wait.
	const wait = asked >= least && asked <= 2147483647 ? asked : least;
	insert({
		id: ++count,
		due: runtime.now() + wait,
		every: isRepeated ? wait : -1,
		callback,
		args,
		next: undefined
	});
	return count;
};

/**
 * @param {unknown} id a timer's number
 * @returns {void}
 */
const clear = (id) => {
	if (id === undefined || id === null) return;
	if (id === running) running = 0;
	let before;
	let timer = first;
	while (timer !== undefined && timer.id !== id) {
		before = timer;
		timer = timer.next;
	}
	if (timer === undefined) return;
	if (before === undefined) first = timer.next;
	else before.next = timer.next;
};

const functions = {
	setTimeout(callback, delay, ...args) {
		return start(callback, 1, delay, false, args);
	},
	setInterval(callback, delay, ...args) {
		return start(callback, 1, delay, true, args);
	},
	setImmediate(callback, ...args) {
		return start(callback, 0, 0, false, args);
	},
	clearTimeout(id) {
		clear(id);
	},
	clearInterval(id) {
		clear(id);
	},
	clearImmediate(id) {
		clear(id);
	}
};
defineGlobal("setTimeout", functions.setTimeout);
defineGlobal("setInterval", functions.setInterval);
defineGlobal("setImmediate", functions.setImmediate);
defineGlobal("clearTimeout", functions.clearTimeout);
defineGlobal("clearInterval", functions.clearInterval);
defineGlobal("clearImmediate", functions.clearImmediate);

runtime.RUN_TIMERS((isDue) => {
	if (isDue) {
		const now = runtime.now();
		while (first !== undefined && first.due <= now) {
			const timer = first;
			first = timer.next;
			running = timer.id;
			runtime.callArray(timer.callback, undefined, timer.args);
			if (timer.every !== -1 && running === timer.id) {
				timer.due = now + timer.every;
				insert(timer);
			}
			running = 0;
			// The intrinsic: others may have put theirs before it.
			const runJobs = runtime.RUN_JOBS();
			runJobs(undefined);
		}
	}
	if (first === undefined) return -1;
	const wait = first.due - runtime.now();
	return wait < 0 ? 0 : wait;
});

/**
 * @param {() => void} callback what runs once
 * @param {number} delay how long to wait
 * @returns {number} the timer's number
 */
const startTimer = (callback, delay) => start(callback, 1, delay, false, []);

module.exports = { clearTimer: clear, startTimer };
