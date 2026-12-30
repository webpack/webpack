/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore immediates

/**
 * The timers: a list the host is told the next one of, and runs when it is due.
 */

const { defineGlobal, defineMethods } = require("./define");
const { TypeError, show } = require("./errors");

/**
 * What a timer's object keeps.
 * @typedef {object} Timer
 * @property {number} id its number
 * @property {number} due when it runs
 * @property {number} wait how long it waits
 * @property {boolean} isRepeated whether it runs again and again
 * @property {boolean} isWaiting whether it is in the list
 * @property {boolean} isReferenced whether the program goes on for it
 * @property {Function | undefined} callback what it runs
 * @property {unknown[]} args with what
 * @property {unknown} context what `AsyncLocalStorage` kept when it was made
 * @property {object} object what the program has of it
 * @property {Timer | undefined} next the timer after it
 */

let first;
let count = 0;
// Which one is running, unless it was cleared.
let running;
// How many of those that wait keep the program going.
let referenced = 0;

/**
 * @param {Timer} timer a timer, which goes after those due no later
 * @returns {void}
 */
const insert = (timer) => {
	timer.isWaiting = true;
	if (timer.isReferenced) referenced++;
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
 * @param {Timer} timer a timer that waits
 * @returns {void}
 */
const remove = (timer) => {
	timer.isWaiting = false;
	if (timer.isReferenced) referenced--;
	if (first === timer) {
		first = timer.next;
		return;
	}
	let before = first;
	while (before.next !== timer) before = before.next;
	before.next = timer.next;
};

const timeouts = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
const immediates = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);

/**
 * @param {unknown} callback what the timer runs
 * @param {number} least the shortest wait
 * @param {unknown} delay how long to wait
 * @param {boolean} isRepeated whether it runs again and again
 * @param {unknown[]} args what the callback is given
 * @returns {object} what the program has of the timer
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
	const object = runtime.newObject(least === 0 ? immediates : timeouts, 0);
	const timer = {
		id: ++count,
		due: runtime.now() + wait,
		wait,
		isRepeated,
		isWaiting: false,
		isReferenced: true,
		callback,
		args,
		context: runtime.ASYNC_CONTEXT(),
		object,
		next: undefined
	};
	runtime.setData(object, timer);
	insert(timer);
	return object;
};

/**
 * @param {unknown} value what the program has of a timer, or its number
 * @returns {Timer | undefined} the timer, `undefined` for one that is no more
 */
const timerOf = (value) => {
	if (value === undefined || value === null) return undefined;
	if (runtime.isObject(value)) {
		const prototype = runtime.getPrototype(value);
		return prototype === timeouts || prototype === immediates
			? runtime.dataOf(value)
			: undefined;
	}
	if (typeof value !== "number" && typeof value !== "string") return undefined;
	const id = runtime.toNumber(value);
	if (running !== undefined && running.id === id) return running;
	let timer = first;
	while (timer !== undefined && timer.id !== id) timer = timer.next;
	return timer;
};

/**
 * @param {unknown} value what the program has of a timer, or its number
 * @returns {void}
 */
const clear = (value) => {
	const timer = timerOf(value);
	if (timer === undefined) return;
	if (timer.isWaiting) remove(timer);
	timer.isRepeated = false;
	timer.callback = undefined;
	timer.args = undefined;
};

/**
 * @param {object} object what the program has of a timer
 * @param {boolean} isReferenced whether the program goes on for it
 * @returns {object} the object
 */
const refer = (object, isReferenced) => {
	const timer = timerOf(object);
	if (timer !== undefined && timer.isReferenced !== isReferenced) {
		timer.isReferenced = isReferenced;
		if (timer.isWaiting) referenced += isReferenced ? 1 : -1;
	}
	return object;
};

const shared = {
	ref() {
		return refer(this, true);
	},
	unref() {
		return refer(this, false);
	},
	hasRef() {
		const timer = timerOf(this);
		return timer !== undefined && timer.isReferenced;
	},
	[runtime.SYMBOL_DISPOSE()]() {
		clear(this);
	}
};
defineMethods(timeouts, shared);
defineMethods(immediates, shared);
defineMethods(timeouts, {
	refresh() {
		const timer = timerOf(this);
		if (timer !== undefined && timer.callback !== undefined) {
			if (timer.isWaiting) remove(timer);
			timer.due = runtime.now() + timer.wait;
			insert(timer);
		}
		return this;
	},
	close() {
		clear(this);
		return this;
	},
	[runtime.SYMBOL_TO_PRIMITIVE()]() {
		return timerOf(this).id;
	}
});
defineMethods(timeouts, { constructor: class Timeout {} });
defineMethods(immediates, { constructor: class Immediate {} });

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
	clearTimeout(timer) {
		clear(timer);
	},
	clearInterval(timer) {
		clear(timer);
	},
	clearImmediate(timer) {
		clear(timer);
	}
};
defineGlobal("setTimeout", functions.setTimeout);
defineGlobal("setInterval", functions.setInterval);
defineGlobal("setImmediate", functions.setImmediate);
defineGlobal("clearTimeout", functions.clearTimeout);
defineGlobal("clearInterval", functions.clearInterval);
defineGlobal("clearImmediate", functions.clearImmediate);

// Gives how long to wait for the next one, `-1` for none; below that, as
// `-2` less the wait, when no program goes on for those that are left.
runtime.RUN_TIMERS((isDue) => {
	if (isDue) {
		const now = runtime.now();
		for (;;) {
			const timer = first;
			if (timer === undefined || timer.due > now) break;
			remove(timer);
			running = timer;
			runtime.ASYNC_CONTEXT(timer.context);
			runtime.callArray(timer.callback, timer.object, timer.args);
			if (timer.isRepeated && !timer.isWaiting) {
				timer.due = now + timer.wait;
				insert(timer);
			}
			running = undefined;
			runtime.ASYNC_CONTEXT(undefined);
			// The intrinsic: others may have put theirs before it.
			const runJobs = runtime.RUN_JOBS();
			runJobs(undefined);
		}
	}
	if (first === undefined) return -1;
	const left = first.due - runtime.now();
	const wait = left < 0 ? 0 : left;
	return referenced > 0 ? wait : -2 - wait;
});

/**
 * @param {() => void} callback what runs once
 * @param {number} delay how long to wait
 * @returns {object} the timer
 */
const startTimer = (callback, delay) => start(callback, 1, delay, false, []);

module.exports = { clearTimer: clear, startTimer };
