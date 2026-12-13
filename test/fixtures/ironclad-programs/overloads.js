"use strict";

// Functions written with `@overload`s, compiled as a copy for each, as the HTML
// parser's `decodeEntities` and `inTableScope` are: what a copy's constants
// decide is decided when the program compiles, as Rust's generics are.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @typedef {{ text: string, map: number[] | undefined }} Shouted */

const NAMES = ["a", "b", "c"];

const GROUP = new Set(["b", "c"]);

/**
 * @param {number[] | undefined} map the marks so far, none at first
 * @param {i32} at where a mark is
 * @returns {number[]} the marks, with it
 * @mut map
 */
const marked = (map, at) => {
	if (map === undefined) map = [];
	map.push(at);
	return map;
};

/**
 * @overload
 * @param {string} str a text
 * @param {boolean=} upper whether to shout it
 * @returns {string} it, perhaps shouted
 */
/**
 * @overload
 * @param {string} str a text
 * @param {boolean | undefined} upper whether to shout it
 * @param {true} withMap with where its `!` is
 * @returns {Shouted} it, perhaps shouted, and where its `!` is
 */
/**
 * @param {string} str a text
 * @param {boolean=} upper whether to shout it
 * @param {boolean=} withMap with where its `!` is
 * @returns {string | Shouted} it, perhaps shouted, with where its `!` is when asked
 */
const shout = (str, upper, withMap) => {
	const at = str.indexOf("!");
	if (at === -1) return withMap ? { text: str, map: undefined } : str;
	/** @type {number[] | undefined} */
	let map;
	if (withMap) map = marked(map, at);
	const text = upper ? str.toUpperCase() : str;
	return withMap ? { text, map: /** @type {number[]} */ (map) } : text;
};

const loud = shout;

/**
 * @overload
 * @param {string} target a name
 * @returns {boolean} whether it is a name
 */
/**
 * @overload
 * @param {Set<string>} target names
 * @returns {boolean} whether one of them is a name
 */
/**
 * @param {string | Set<string>} target a name, or names
 * @returns {boolean} whether it, or one of them, is a name
 * @borrow target
 */
const among = (target) => {
	const set = typeof target === "string" ? null : target;
	for (const name of NAMES) {
		if (set ? set.has(name) : name === target) return true;
	}
	return false;
};

/**
 * @overload
 * @param {string} target a name
 * @returns {string} whether it is a name, said
 */
/**
 * @overload
 * @param {Set<string>} target names
 * @returns {string} whether one of them is a name, said
 */
/**
 * @param {string | Set<string>} target a name, or names
 * @returns {string} whether it, or one of them, is a name, said: each copy calls its own copy of `among`
 * @borrow target
 */
const said = (target) => (among(target) ? "yes" : "no");

/**
 * @typedef {object} Hooks
 * @property {((text: string) => number)=} measure what a text weighs
 */

/**
 * @param {string} text a text
 * @param {((text: string) => number)=} weigh what a text weighs
 * @returns {number} its length, where nothing weighs it
 */
const weighed = (text, weigh) => (weigh === undefined ? text.length : -1);

/**
 * @overload
 * @param {string} target a text
 * @param {Hooks=} hooks what weighs a text
 * @returns {number} its weight
 */
/**
 * @overload
 * @param {Set<string>} target texts
 * @param {Hooks=} hooks what weighs a text
 * @returns {number} how many
 */
/**
 * @param {string | Set<string>} target a text, or texts
 * @param {Hooks=} hooks what weighs a text
 * @returns {number} its weight, or how many
 * @borrow target
 */
const weight = (target, hooks = {}) =>
	typeof target === "string" ? weighed(target, hooks.measure) : target.size;

/**
 * @param {string} word a word
 * @returns {string} what each copy makes of it
 */
function overloads(word) {
	const mapped = shout(word, true, true);
	const marks = mapped.map === undefined ? "none" : String(mapped.map.length);
	return `${shout(word)},${loud(word, true)},${mapped.text}:${marks},${among(word)},${among(GROUP)},${weight(word)},${weight(GROUP)},${said(word)},${said(GROUP)}`;
}

module.exports = { overloads };
