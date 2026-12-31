"use strict";

// A `boolean | string` and other values of several types, from the host and back.

// call: local("x")
// call: local("longer")
// call: local("other")
// call: option({ mode: "x" })
// call: option({ mode: "other" })
// call: option({ mode: "" })
// call: option({ mode: true })
// call: option({ mode: false })
// call: option({})
// call: size({ mode: true, size: 4 })
// call: size({ mode: true, size: "wide" })
// call: kept({ mode: "kept text" }, 3)
// call: kept({ mode: false }, 3)
// call: kept({}, 0)
// call: asked({ mode: 1, onAsk: (a, b) => `${typeof a} ${a}, ${typeof b} ${b}` })
// call: asked({ mode: "z", onAsk: (a, b) => b === undefined })
// call: asked({ mode: "z", onAsk: () => "z" })
// call: inner({ mode: true, inner: { name: "in", limit: null } })
// call: inner({ mode: true, inner: { name: "in", limit: 3 } })
// call: inner({ mode: true })
// call: asked({ mode: "z" })
// call: spelled({ mode: "z", onSpell: (words) => words.join("-") }, 3)
// call: spelled({ mode: "z", onSpell: null }, 3)
// call: spelled({ mode: "z" }, 2)

/**
 * @typedef {object} Inner
 * @property {string | null} name its name
 * @property {number | null} limit its limit
 * @property {(() => boolean)=} onRead asked when read
 */

/**
 * @typedef {object} Options
 * @property {(boolean | string)=} mode a mode
 * @property {number | string} size a size
 * @property {((mode: boolean | string | undefined, limit: number | undefined) => string | boolean)=} onAsk asked for a mode
 * @property {Inner=} inner more of them
 * @property {((words: number[]) => string) | null | undefined} onSpell asked for a list's spelling
 */

/**
 * @param {string} text a text
 * @returns {string} what it is
 */
const local = (text) => {
	/** @type {boolean | string} */
	const value = text;
	if (value === "x") return "is x";
	return value === "longer" ? "is longer" : "neither";
};

/**
 * @param {Options} options options
 * @returns {string} what the mode is
 */
const option = (options) => {
	const mode = options.mode;
	if (mode === undefined) return "none";
	if (mode === "x") return "x";
	return typeof mode === "string" ? `text ${mode}` : mode ? "on" : "off";
};

/**
 * @param {Options} options options
 * @returns {string} what the size is
 */
const size = (options) => {
	const given = options.size;
	return typeof given === "string" ? given : `${given}px`;
};

class Keeper {
	constructor() {
		/** @type {boolean | string | undefined} */
		this.mode = undefined;
		/** @type {(boolean | string | undefined)[]} */
		this.modes = [];
	}

	/**
	 * @param {Options} options options
	 * @returns {void}
	 */
	keep(options) {
		this.mode = options.mode;
		this.modes.push(options.mode);
	}
}

/**
 * @param {Options} options options
 * @param {number} count how often it is kept
 * @returns {string} what was kept last
 */
const kept = (options, count) => {
	/** @type {Mutable<Keeper>} */
	const keeper = new Keeper();
	for (let i = 0; i < count; i++) keeper.keep(options);
	const { mode } = keeper;
	return typeof mode === "string"
		? `${mode} ${keeper.modes.length}`
		: mode === undefined
			? "nothing"
			: "a boolean";
};

/**
 * @param {Options} options options
 * @returns {string} what the host answered
 */
const asked = (options) => {
	if (!options.onAsk) return "not asked";
	const first = options.onAsk(options.mode, 2);
	const second = options.onAsk("z", undefined);
	return `${first === "z" ? "z" : typeof first === "string" ? first : "boolean"}; ${typeof second === "string" ? second : "boolean"}`;
};

/**
 * @param {Options} options options
 * @returns {string} what the inner ones are
 */
const inner = (options) => {
	const more = options.inner;
	if (!more) return "none";
	const limit = more.limit;
	return `${more.name === null ? "unnamed" : "named"} ${limit === null ? "unlimited" : String(limit)}`;
};

/**
 * @param {Options} options options
 * @param {number} count how many it lists
 * @returns {string} the list, as the host spells it
 */
const spelled = (options, count) => {
	/** @type {Mutable<number[]>} */
	const words = [];
	for (let i = 0; i < count; i++) words.push(i);
	return options.onSpell ? options.onSpell(words) : "not spelled";
};

module.exports = { asked, inner, kept, local, option, size, spelled };
