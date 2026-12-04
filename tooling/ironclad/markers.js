/*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The marker vocabulary, kept apart from `instrument.js` so every tool that
 * reads markers shares one definition of what each spelling means.
 */

// Every spelling of a marker, mapped to the one the tools use. `ref` and `mut`
// are Rust's own keywords for the same two ideas, and the single letters are
// there for inline markers, where a signature otherwise turns into more
// comment than code.
const MARKER_ALIASES = new Map([
	["b", "borrow"],
	["bm", "borrowMut"],
	["borrow", "borrow"],
	["borrowMut", "borrowMut"],
	["br", "borrow"],
	["brm", "borrowMut"],
	["m", "move"],
	["move", "move"],
	["mut", "borrowMut"],
	["mv", "move"],
	["o", "once"],
	["once", "once"],
	["ref", "borrow"],
	["refMut", "borrowMut"]
]);

// Longest first, so `borrowMut` is never read as `borrow` followed by `Mut`.
const MARKER_ALTERNATION = [...MARKER_ALIASES.keys()]
	.sort((a, b) => b.length - a.length)
	.join("|");

// A JSDoc tag, so `@move` counts and `docs@move` does not.
const MARKER_REGEXP = new RegExp(`(?:^|[\\s*])@(${MARKER_ALTERNATION})\\b`);

// `@move config` in a function's JSDoc, naming the parameter it applies to.
const NAMED_MARKER_REGEXP = new RegExp(
	`(?:^|[\\s*])@(${MARKER_ALTERNATION})[ \\t]+([A-Za-z_$][\\w$]*)(?:[ \\t]+('?[A-Za-z_$][\\w$]*))?`,
	"g"
);

// Rust's `'static`: a borrow that outlives the program, so nothing local may
// satisfy it.
const STATIC_LIFETIME = "'static";

// A lifetime written beside, or instead of, a marker: `/** @borrow 'static */`.
const LIFETIME_REGEXP = /(?:^|[\s*])('static)(?![\w$])/;

// Expressions whose value is always an object, so a `FinalizationRegistry` can
// hold them. Everything else is either a primitive — `register` throws on one —
// or not knowable without running the program.
const OBJECT_SITE_TYPES = new Set([
	"ArrayExpression",
	"ArrowFunctionExpression",
	"ClassExpression",
	"FunctionExpression",
	"NewExpression",
	"ObjectExpression"
]);

/**
 * @param {string} alias marker as it was written
 * @returns {string} the spelling the tools use
 */
const marker = (alias) => /** @type {string} */ (MARKER_ALIASES.get(alias));

/**
 * A regex literal is an object too, but it arrives as a `Literal` carrying a
 * `regex` field rather than as a node type of its own.
 * Takes the shape both ESLint's and `WebpackParser`'s nodes have.
 * @param {{ type: string, regex?: unknown }} node node to test
 * @returns {boolean} true when the expression always evaluates to an object
 */
const isObjectSite = (node) =>
	OBJECT_SITE_TYPES.has(node.type) ||
	(node.type === "Literal" && Boolean(node.regex));

module.exports = {
	MARKER_ALIASES,
	MARKER_ALTERNATION,
	LIFETIME_REGEXP,
	MARKER_REGEXP,
	NAMED_MARKER_REGEXP,
	OBJECT_SITE_TYPES,
	STATIC_LIFETIME,
	isObjectSite,
	marker
};
