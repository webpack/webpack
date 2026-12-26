/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/** @typedef {[number, number]} HighResolutionTime seconds and nanoseconds */

// Inlines `lib/util/hrtime.js`: dev server clients copy this file and
// `createConsoleLogger.js` into their own runtime, without other modules.
/** @type {(previous?: HighResolutionTime) => HighResolutionTime} */
const hrtime =
	typeof process !== "undefined" &&
	typeof process.versions === "object" &&
	process.versions !== null &&
	typeof process.versions.node === "string"
		? (previous) => process.hrtime(previous)
		: (previous) => {
				const milliseconds =
					// eslint-disable-next-line n/no-unsupported-features/node-builtins
					typeof performance !== "undefined" ? performance.now() : Date.now();
				let seconds = Math.floor(milliseconds / 1000);
				let nanoseconds = Math.round((milliseconds - seconds * 1000) * 1e6);
				if (nanoseconds === 1e9) {
					seconds++;
					nanoseconds = 0;
				}
				if (previous) {
					seconds -= previous[0];
					nanoseconds -= previous[1];
					if (nanoseconds < 0) {
						seconds--;
						nanoseconds += 1e9;
					}
				}
				return [seconds, nanoseconds];
			};

const LogType = Object.freeze({
	error: /** @type {"error"} */ ("error"), // message, c style arguments
	warn: /** @type {"warn"} */ ("warn"), // message, c style arguments
	info: /** @type {"info"} */ ("info"), // message, c style arguments
	log: /** @type {"log"} */ ("log"), // message, c style arguments
	debug: /** @type {"debug"} */ ("debug"), // message, c style arguments

	trace: /** @type {"trace"} */ ("trace"), // no arguments

	group: /** @type {"group"} */ ("group"), // [label]
	groupCollapsed: /** @type {"groupCollapsed"} */ ("groupCollapsed"), // [label]
	groupEnd: /** @type {"groupEnd"} */ ("groupEnd"), // [label]

	profile: /** @type {"profile"} */ ("profile"), // [profileName]
	profileEnd: /** @type {"profileEnd"} */ ("profileEnd"), // [profileName]

	time: /** @type {"time"} */ ("time"), // name, time as [seconds, nanoseconds]

	clear: /** @type {"clear"} */ ("clear"), // no arguments
	status: /** @type {"status"} */ ("status") // message, arguments
});

module.exports.LogType = LogType;

/** @typedef {typeof LogType[keyof typeof LogType]} LogTypeEnum */
/** @typedef {Map<string | undefined, [number, number]>} TimersMap */

const LOG_SYMBOL = Symbol("webpack logger raw log method");
const TIMERS_SYMBOL = Symbol("webpack logger times");
const TIMERS_AGGREGATES_SYMBOL = Symbol("webpack logger aggregated times");

// types-coverage-ignore any: a logger takes what `console.log()` takes, and a `log` hook reads it back
/** @typedef {EXPECTED_ANY[]} Args */
/** @typedef {(type: LogTypeEnum, args?: Args) => void} LogFn */
/** @typedef {(name: string | (() => string)) => Logger} GetChildLogger */
/**
 * The logger with its symbol-keyed slots, which TypeScript 7 doesn't infer from `this[symbol] = value`.
 * @typedef {Logger & { [LOG_SYMBOL]: LogFn, [TIMERS_SYMBOL]?: TimersMap, [TIMERS_AGGREGATES_SYMBOL]?: TimersMap }} LoggerWithSlots
 */

/**
 * Types the logger's symbol-keyed slots.
 * @param {Logger} logger logger
 * @returns {LoggerWithSlots} the same logger
 */
const withSlots = (logger) => /** @type {LoggerWithSlots} */ (logger);

class Logger {
	/**
	 * Creates an instance of Logger.
	 * @param {LogFn} log log function
	 * @param {GetChildLogger} getChildLogger function to create child logger
	 */
	constructor(log, getChildLogger) {
		withSlots(this)[LOG_SYMBOL] = log;
		/** @type {GetChildLogger} */
		this.getChildLogger = getChildLogger;
	}

	/**
	 * Processes the provided arg.
	 * @param {Args} args args
	 */
	error(...args) {
		withSlots(this)[LOG_SYMBOL](LogType.error, args);
	}

	/**
	 * Processes the provided arg.
	 * @param {Args} args args
	 */
	warn(...args) {
		withSlots(this)[LOG_SYMBOL](LogType.warn, args);
	}

	/**
	 * Processes the provided arg.
	 * @param {Args} args args
	 */
	info(...args) {
		withSlots(this)[LOG_SYMBOL](LogType.info, args);
	}

	/**
	 * Processes the provided arg.
	 * @param {Args} args args
	 */
	log(...args) {
		withSlots(this)[LOG_SYMBOL](LogType.log, args);
	}

	/**
	 * Processes the provided arg.
	 * @param {Args} args args
	 */
	debug(...args) {
		withSlots(this)[LOG_SYMBOL](LogType.debug, args);
	}

	/**
	 * Processes the provided condition.
	 * @param {boolean=} condition condition
	 * @param {Args} args args
	 */
	assert(condition, ...args) {
		if (!condition) {
			withSlots(this)[LOG_SYMBOL](LogType.error, args);
		}
	}

	trace() {
		withSlots(this)[LOG_SYMBOL](LogType.trace, ["Trace"]);
	}

	clear() {
		withSlots(this)[LOG_SYMBOL](LogType.clear);
	}

	/**
	 * Processes the provided arg.
	 * @param {Args} args args
	 */
	status(...args) {
		withSlots(this)[LOG_SYMBOL](LogType.status, args);
	}

	/**
	 * Processes the provided arg.
	 * @param {Args} args args
	 */
	group(...args) {
		withSlots(this)[LOG_SYMBOL](LogType.group, args);
	}

	/**
	 * Processes the provided arg.
	 * @param {Args} args args
	 */
	groupCollapsed(...args) {
		withSlots(this)[LOG_SYMBOL](LogType.groupCollapsed, args);
	}

	groupEnd() {
		withSlots(this)[LOG_SYMBOL](LogType.groupEnd);
	}

	/**
	 * Processes the provided label.
	 * @param {string=} label label
	 */
	profile(label) {
		withSlots(this)[LOG_SYMBOL](LogType.profile, [label]);
	}

	/**
	 * Processes the provided label.
	 * @param {string=} label label
	 */
	profileEnd(label) {
		withSlots(this)[LOG_SYMBOL](LogType.profileEnd, [label]);
	}

	/**
	 * Processes the provided label.
	 * @param {string} label label
	 */
	time(label) {
		const slots = withSlots(this);
		slots[TIMERS_SYMBOL] = slots[TIMERS_SYMBOL] || new Map();
		slots[TIMERS_SYMBOL].set(label, hrtime());
	}

	/**
	 * Processes the provided label.
	 * @param {string=} label label
	 */
	timeLog(label) {
		const slots = withSlots(this);
		const prev = slots[TIMERS_SYMBOL] && slots[TIMERS_SYMBOL].get(label);
		if (!prev) {
			throw new Error(`No such label '${label}' for Logger.timeLog()`);
		}
		const time = hrtime(prev);
		slots[LOG_SYMBOL](LogType.time, [label, ...time]);
	}

	/**
	 * Processes the provided label.
	 * @param {string=} label label
	 */
	timeEnd(label) {
		const slots = withSlots(this);
		const prev = slots[TIMERS_SYMBOL] && slots[TIMERS_SYMBOL].get(label);
		if (!prev) {
			throw new Error(`No such label '${label}' for Logger.timeEnd()`);
		}
		const time = hrtime(prev);
		/** @type {TimersMap} */
		(slots[TIMERS_SYMBOL]).delete(label);
		slots[LOG_SYMBOL](LogType.time, [label, ...time]);
	}

	/**
	 * Processes the provided label.
	 * @param {string=} label label
	 */
	timeAggregate(label) {
		const slots = withSlots(this);
		const prev = slots[TIMERS_SYMBOL] && slots[TIMERS_SYMBOL].get(label);
		if (!prev) {
			throw new Error(`No such label '${label}' for Logger.timeAggregate()`);
		}
		const time = hrtime(prev);
		/** @type {TimersMap} */
		(slots[TIMERS_SYMBOL]).delete(label);
		slots[TIMERS_AGGREGATES_SYMBOL] =
			slots[TIMERS_AGGREGATES_SYMBOL] || new Map();
		const current = slots[TIMERS_AGGREGATES_SYMBOL].get(label);
		if (current !== undefined) {
			if (time[1] + current[1] > 1e9) {
				time[0] += current[0] + 1;
				time[1] = time[1] - 1e9 + current[1];
			} else {
				time[0] += current[0];
				time[1] += current[1];
			}
		}
		slots[TIMERS_AGGREGATES_SYMBOL].set(label, time);
	}

	/**
	 * Time aggregate end.
	 * @param {string=} label label
	 */
	timeAggregateEnd(label) {
		const slots = withSlots(this);
		if (slots[TIMERS_AGGREGATES_SYMBOL] === undefined) return;
		const time = slots[TIMERS_AGGREGATES_SYMBOL].get(label);
		if (time === undefined) return;
		slots[TIMERS_AGGREGATES_SYMBOL].delete(label);
		slots[LOG_SYMBOL](LogType.time, [label, ...time]);
	}
}

/**
 * Writes an entry another logger already formed, such as one a loader thread sent, with its type and arguments as they are.
 * @param {Logger} logger the logger to write to
 * @param {LogTypeEnum} type the entry's type
 * @param {Args=} args its arguments
 * @returns {void}
 */
const writeLogEntry = (logger, type, args) => {
	withSlots(logger)[LOG_SYMBOL](type, args);
};

module.exports.Logger = Logger;
module.exports.writeLogEntry = writeLogEntry;
