/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	compileGlobList,
	expandPathGlobBraces,
	globParentDepth,
	optimizeGlobSegments
} = require("./globUtils");
const { WINDOWS_PATH_SEPARATOR_REGEXP } = require("./identifier");

/** @typedef {(path: string) => boolean} GlobMatcher */

/**
 * @typedef {object} GlobOptions
 * @property {boolean=} caseSensitive false to match letters in any case, true by default
 */

/**
 * @typedef {object} GlobScan
 * @property {string} base the literal directory in front of the first glob segment, unescaped, with `/` separators; `""` when the pattern opens with a glob
 * @property {string} glob the rest of the pattern, `""` when the pattern is a literal path
 */

// `*`, `?`, `[`, `{` and the `(` of `@(...)`, `!(...)` and `+(...)` open a glob
const GLOB_SYNTAX_REGEXP = /[(*?[{]/g;
// a one-character class such as `[*]` is the escaped form of that character
const ESCAPED_CHARACTER_REGEXP = /\[([^!/^])\]/g;
// a root keeps its separator, `C:` alone means the drive's current directory
const ROOT_REGEXP = /^(?:[A-Za-z]:)?$/;

/**
 * Compiles glob patterns into one matcher, as `module.rules[].glob` does: the patterns are OR-ed and a leading `!` subtracts.
 * `\` separates path segments in patterns and paths alike, so `path.resolve` output works on every OS; a relative pattern matches at any depth.
 * @param {string | string[]} patterns glob patterns
 * @param {GlobOptions=} options options
 * @returns {GlobMatcher} matcher, true for a path the patterns select
 * @experimental exposed as `webpack.util.glob.compile`; unstable API
 */
const compile = (patterns, options) =>
	compileGlobList(
		Array.isArray(patterns) ? patterns : [patterns],
		(pattern) => {
			throw new Error(`Invalid glob pattern: ${pattern}`);
		},
		options
	);

/**
 * Escapes a path so a pattern matches it literally, wrapping each glob character in a class (`a[1]` becomes `a[[]1]`).
 * A leading `!` gets a `./` in front, so a pattern list doesn't read it as a negation.
 * @param {string} path path
 * @returns {string} pattern matching only that path
 * @experimental exposed as `webpack.util.glob.escape`; unstable API
 */
const escape = (path) => {
	const escaped = path.replace(GLOB_SYNTAX_REGEXP, "[$&]");
	return escaped.startsWith("!") ? `./${escaped}` : escaped;
};

/**
 * Splits a pattern into the directory to watch or walk from and the glob below it (`src/**\/*.js` gives `{ base: "src", glob: "**\/*.js" }`).
 * Strip a leading `!` before scanning a negation from a pattern list.
 * @param {string} pattern glob pattern
 * @returns {GlobScan} the literal base and the glob
 * @experimental exposed as `webpack.util.glob.scan`; unstable API
 */
const scan = (pattern) => {
	let normalized = pattern.replace(WINDOWS_PATH_SEPARATOR_REGEXP, "/");
	let lastSeparator = -1;
	let i = 0;
	for (; i < normalized.length; i++) {
		const c = normalized[i];
		if (c === "/") {
			lastSeparator = i;
		} else if (
			c === "[" &&
			normalized[i + 2] === "]" &&
			normalized[i + 1] !== "!" &&
			normalized[i + 1] !== "^" &&
			normalized[i + 1] !== "/"
		) {
			i += 2;
		} else if (
			c === "*" ||
			c === "?" ||
			c === "[" ||
			c === "{" ||
			((c === "@" || c === "!" || c === "+") && normalized[i + 1] === "(")
		) {
			break;
		}
	}
	if (i >= normalized.length) {
		return {
			base: normalized.replace(ESCAPED_CHARACTER_REGEXP, "$1"),
			glob: ""
		};
	}
	// a match resolves `<name>/..`, so the base has to step out of the name too
	if (normalized.slice(0, lastSeparator).split("/").includes("..")) {
		// the folding drops the empty segment a UNC path's `//` starts with
		const unc = normalized.startsWith("//") ? "/" : "";
		const parts = optimizeGlobSegments(
			normalized.slice(unc.length, lastSeparator).split("/")
		);
		const rest = normalized.slice(lastSeparator + 1);
		if (parts.length === 1 && parts[0] === "" && normalized[0] !== "/") {
			normalized = rest;
			lastSeparator = -1;
		} else {
			const prefix = unc + parts.join("/");
			normalized = `${prefix}/${rest}`;
			lastSeparator = prefix.length;
		}
	}
	// `**` may match no directory, so a `..` below it can climb above the base
	let parents = globParentDepth(
		normalized.slice(lastSeparator + 1),
		expandPathGlobBraces
	);
	for (; parents > 0 && lastSeparator > 0; parents--) {
		const previous = normalized.lastIndexOf("/", lastSeparator - 1);
		if (previous !== -1) {
			lastSeparator = previous;
		} else if (!ROOT_REGEXP.test(normalized.slice(0, lastSeparator))) {
			lastSeparator = -1;
		} else {
			break;
		}
	}
	if (lastSeparator === -1) return { base: "", glob: normalized };
	const prefix = normalized.slice(0, lastSeparator);
	return {
		base: (ROOT_REGEXP.test(prefix) ? `${prefix}/` : prefix).replace(
			ESCAPED_CHARACTER_REGEXP,
			"$1"
		),
		glob: normalized.slice(lastSeparator + 1)
	};
};

module.exports = { compile, escape, scan };
