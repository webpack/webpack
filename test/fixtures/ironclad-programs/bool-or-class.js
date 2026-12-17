"use strict";

// An option that is `true` for a new log or a log to reuse, as the JavaScript
// parser's `scopes`: one pointer with spare values for `true`, `false` and
// `undefined`, as Rust packs `Option<Box<T>>`; the log shared by its holders.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/**
 * What a run saw, kept by the caller, the module and a tree alike.
 * @implements {Shared}
 */
class Log {
	constructor() {
		/** @type {string[]} */
		this.lines = [];
	}

	/**
	 * @param {string} line what to keep
	 * @returns {void}
	 * @mut this
	 */
	add(line) {
		this.lines.push(line);
	}

	/**
	 * @returns {void}
	 * @mut this
	 */
	reset() {
		this.lines.length = 0;
	}
}

class Tree {
	constructor() {
		/** @type {Log | null} */
		this._log = null;
	}
}

/**
 * @typedef {object} RunOptions
 * @property {(boolean | Log)=} log `true` for a new log, or a log to reuse
 * @property {((count: i32) => void)=} report told how many words were read
 */

/** @type {Log | null} what the running call records, null without `log` */
let current = null;

/**
 * @param {string} text words
 * @param {RunOptions=} options what to log
 * @returns {string} what the tree's log holds, `-` without one
 */
const run = (text, options = {}) => {
	const log = options.log;
	if (log instanceof Log) {
		log.reset();
		current = log;
	} else {
		current = log === true ? new Log() : null;
	}
	/** @mut */
	const tree = new Tree();
	tree._log = current;
	let start = 0;
	for (let i = 0; i <= text.length; i++) {
		if (i === text.length || text.charCodeAt(i) === 32) {
			if (current !== null && i > start) current.add(text.slice(start, i));
			start = i + 1;
		}
	}
	const kept = tree._log;
	let out = kept === null ? "-" : "";
	if (kept !== null) {
		for (let i = 0; i < kept.lines.length; i++) out += `${kept.lines[i]};`;
	}
	current = null;
	return out;
};

/**
 * @returns {Log} a log to pass to `run`
 */
const makeLog = () => new Log();

module.exports = { makeLog, run };
