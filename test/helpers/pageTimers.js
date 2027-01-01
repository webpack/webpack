"use strict";

// The timers of the pages the running test case opened. A real page's timers end
// with it, so a chunk load nothing served can't reject during a later test file.

/** @typedef {ReturnType<typeof setTimeout>} Timer */

/** @type {Set<Timer>} */
const timers = new Set();

/**
 * `setTimeout` for a page, whose timers never keep the process alive.
 * @template {unknown[]} TArgs
 * @param {(...args: TArgs) => void} fn callback
 * @param {number=} ms delay
 * @param {TArgs} args callback arguments
 * @returns {Timer} the timer
 */
const setPageTimeout = (fn, ms, ...args) => {
	const timer = setTimeout(() => {
		timers.delete(timer);
		fn(...args);
	}, ms);
	timers.add(timer);
	// Deno's setTimeout returns a number
	if (typeof timer.unref === "function") timer.unref();
	return timer;
};

/**
 * Ends the timers of every page opened so far, as closing them would.
 * @returns {void}
 */
const closePages = () => {
	for (const timer of timers) clearTimeout(timer);
	timers.clear();
};

module.exports = { closePages, setPageTimeout };
