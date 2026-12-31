"use strict";

// A typedef whose fields lead back to it, itself or through another, is a record
// known by its name, as Rust's `struct Node { children: Vec<Node> }`; a field of
// no type the compiler reads is left out, and a pattern takes a parameter apart.

// call: rendered(3)
// call: rendered(0)
// call: depth(4)
// call: chained("abc")
// call: weighed(2)
// call: transforms(true)
// call: transforms(false)

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

/**
 * @typedef {object} RuleEntry
 * @property {string} text the rule
 * @property {RuleEntry[] | null} children what it holds
 * @property {number=} weight its weight
 */

/**
 * @typedef {{ name: string, scope: Scope | null }} Span
 * @typedef {{ spans: Map<string, Span>, outer: Scope | null, seen: RegExp | null }} Scope
 */

/** @typedef {{ colors?: boolean, comments?: boolean | "some" | RegExp | ((text: string) => boolean), rules?: boolean }} Switches */

/** @type {Required<Switches>} */
const ALL = Object.freeze({ colors: true, comments: "some", rules: false });

/**
 * @param {i32} level how many are under it
 * @returns {RuleEntry} a rule
 */
const entryOf = (level) => {
	/** @type {Mutable<RuleEntry[]>} */
	const children = [];
	for (let i = 0; i < level; i++) children.push(entryOf(i));
	return {
		text: `r${level}`,
		children: level === 0 ? null : children,
		weight: level
	};
};

/**
 * @param {Borrowed<RuleEntry>} entry a rule
 * @returns {string} it and what it holds
 */
const render = ({ text, children }) => {
	if (children === null) return text;
	let out = `${text}(`;
	for (const child of children) out += render(child);
	return `${out})`;
};

/**
 * @param {i32} level how deep
 * @returns {string} a tree of rules
 */
const rendered = (level) => {
	const entry = entryOf(level);
	return render(entry);
};

/**
 * @param {Borrowed<RuleEntry>} entry a rule
 * @returns {i32} how deep it goes
 */
const depthOf = (entry) => {
	const { children } = entry;
	let deepest = 0;
	if (children !== null) {
		for (const child of children) deepest = Math.max(deepest, depthOf(child));
	}
	return deepest + 1;
};

/**
 * @param {i32} level how deep
 * @returns {i32} that, and one
 */
const depth = (level) => {
	const entry = entryOf(level);
	return depthOf(entry);
};

/**
 * @param {string} text a scope for each letter, each around the next
 * @returns {string} their spans, outward
 */
const chained = (text) => {
	/** @type {Scope | null} */
	let scope = null;
	for (let i = 0; i < text.length; i++) {
		/** @type {Mutable<Scope>} */
		const made = { spans: new Map(), outer: scope, seen: null };
		made.spans.set("own", { name: text[i], scope: null });
		scope = made;
	}
	let out = "";
	let at = scope;
	while (at !== null) {
		out += at.spans.get("own").name;
		at = at.outer;
	}
	return out;
};

/**
 * @param {Borrowed<{ first: number, second: RuleEntry }>} given two of them
 * @param {number} scale how much more
 * @returns {number} their weight
 */
const weigh = ({ first, second: entry }, scale) =>
	(first + entry.weight) * scale;

/**
 * @param {i32} level how deep
 * @returns {number} its weight
 */
const weighed = (level) => {
	const pair = { first: 1.5, second: entryOf(level) };
	return weigh(pair, 2);
};

/**
 * @param {Borrowed<Switches | undefined>} options what is given
 * @returns {Required<Switches>} every switch
 */
const switchesFrom = (options) => {
	/** @type {Mutable<Required<Switches>>} */
	const out = { ...ALL };
	if (options !== undefined) {
		for (const name of Object.keys(ALL)) {
			const value = options[/** @type {keyof Switches} */ (name)];
			if (value !== undefined) {
				/** @type {{ [name: string]: boolean }} */ (out)[name] = value;
			}
		}
	}
	return out;
};

/**
 * @param {boolean} isGiven whether any is given
 * @returns {string} the switches
 */
const transforms = (isGiven) => {
	const given = switchesFrom(isGiven ? { colors: false } : undefined);
	const all = switchesFrom(undefined);
	return `${given.colors} ${given.rules} ${all.colors} ${all.rules}`;
};

module.exports = { chained, depth, rendered, transforms, weighed };
