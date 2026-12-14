/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The marker vocabulary, kept apart from `instrument.js` so every tool that
 * reads markers shares one definition of what each spelling means.
 */

// Every spelling of a marker, mapped to the one the tools use: the full name,
// or one letter (`bm` for `borrowMut`, which `b` already stands beside).
// `mut` is Rust's own word, and already short.
const MARKER_ALIASES = new Map([
	["b", "borrow"],
	["bm", "borrowMut"],
	["borrow", "borrow"],
	["borrowMut", "borrowMut"],
	["cell", "cell"],
	["drop", "drop"],
	["m", "move"],
	["move", "move"],
	["mut", "mut"],
	["o", "once"],
	["once", "once"],
	["outlives", "outlives"],
	["shared", "shared"],
	["unsafe", "unsafe"]
]);

// Tags the compiler reads that are no ownership marker: `@ironclad <value>`,
// a function compiled as returning that value.
const COMPILER_TAGS = ["ironclad"];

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

// A lifetime written beside, or instead of, a marker: `/** @move 'static */`.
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

module.exports = {
	COMPILER_TAGS,
	LIFETIME_REGEXP,
	MARKER_ALIASES,
	MARKER_ALTERNATION,
	MARKER_REGEXP,
	NAMED_MARKER_REGEXP,
	OBJECT_SITE_TYPES,
	STATIC_LIFETIME,
	marker
};
