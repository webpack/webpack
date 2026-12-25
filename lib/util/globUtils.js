/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const { join: joinPath } = require("../fs/fs");
const {
	ABSOLUTE_PATH_REGEXP,
	WINDOWS_PATH_SEPARATOR_REGEXP
} = require("./identifier");
const memoize = require("./memoize");
const { path } = require("./path");

// watchpack's glob-to-regexp core, loaded only when a glob is translated
const getGlobToRegExpSource = memoize(
	() => require("watchpack").util.globToRegExp
);

/** @typedef {{ caseSensitive?: boolean, requireLiteralLeadingDot?: boolean }} GlobMatchOptions */
/** @typedef {(str: string) => boolean} GlobMatcher */
/** @import { GlobCondition } from "../../declarations/WebpackOptions.js" */
/** @import Module from "../module/Module.js" */

/**
 * @param {string} s string
 * @returns {string} escaped glob pattern
 */
const escapeGlobPattern = (s) => {
	let result = "";
	for (const c of s) {
		result +=
			c === "*" || c === "?" || c === "[" || c === "]" || c === "{" || c === "}"
				? `\\${c}`
				: c;
	}
	return result;
};

/**
 * @param {string} s string
 * @returns {string} normalized path separators for glob patterns
 */
const normalizePathSeparators = (s) => {
	let result = "";
	const chars = [...s];
	for (let i = 0; i < chars.length; i++) {
		const c = chars[i];
		if (c === "\\") {
			const next = chars[i + 1];
			if (
				next === "*" ||
				next === "?" ||
				next === "[" ||
				next === "]" ||
				next === "{" ||
				next === "}"
			) {
				result += c;
			} else {
				result += "/";
			}
		} else {
			result += c;
		}
	}
	return result;
};

/**
 * @param {string} s string
 * @returns {string} normalized path separators for filesystem paths
 */
const normalizePathSeparatorsForPath = (s) =>
	// the scan is cheaper than the replace, and most paths have no `\`
	s.includes("\\") ? s.replace(WINDOWS_PATH_SEPARATOR_REGEXP, "/") : s;

/**
 * @param {string} s string
 * @returns {string} unescaped glob path
 */
const unescapeGlobPath = (s) => {
	let result = "";
	const chars = [...s];
	for (let i = 0; i < chars.length; i++) {
		const c = chars[i];
		if (c === "\\") {
			const next = chars[i + 1];
			if (
				next === "*" ||
				next === "?" ||
				next === "[" ||
				next === "]" ||
				next === "{" ||
				next === "}"
			) {
				result += next;
				i++;
			} else {
				result += c;
			}
		} else {
			result += c;
		}
	}
	return result;
};

/**
 * @param {string} c character
 * @returns {boolean} is glob metacharacter
 */
const isGlobMetacharacter = (c) =>
	c === "*" || c === "?" || c === "[" || c === "{";

/**
 * @param {string} pattern pattern
 * @returns {number} end index of base directory
 */
const globBaseDirEnd = (pattern) => {
	let escaped = false;
	let idx = pattern.length;
	for (let byteIdx = 0; byteIdx < pattern.length; byteIdx++) {
		const c = pattern[byteIdx];
		if (escaped) {
			escaped = false;
			continue;
		}
		if (c === "\\") {
			escaped = true;
			continue;
		}
		if (isGlobMetacharacter(c)) {
			idx = byteIdx;
			break;
		}
	}
	const slashIdx = pattern.lastIndexOf("/", idx - 1);
	return slashIdx === -1 ? 0 : slashIdx + 1;
};

/**
 * @param {string} pattern pattern
 * @returns {string} base directory
 */
const extractGlobBaseDir = (pattern) => {
	const end = globBaseDirEnd(pattern);
	return end === 0 ? "./" : pattern.slice(0, end);
};

/**
 * How many directories above its literal base a glob can reach. `**` may match no
 * directory, so a `..` after it climbs, while any other segment matches exactly one.
 * @param {string} glob the glob below the base
 * @param {(glob: string) => string[] | null=} expand how the matcher expands braces
 * @returns {number} the directories a match can sit above the base
 */
const globParentDepth = (glob, expand = expandGlobBraces) => {
	// a brace can spell `..` too, as `{.,x}.` does
	if (!glob.includes("..") && !glob.includes("{")) return 0;
	const alternatives = expand(glob) || [glob];
	let climb = 0;
	for (const alternative of alternatives) {
		let depth = 0;
		for (const segment of alternative.split("/")) {
			if (segment === "..") {
				depth--;
				if (-depth > climb) climb = -depth;
			} else if (segment !== "**" && segment !== "." && segment !== "") {
				depth++;
			}
		}
	}
	return climb;
};

/**
 * @param {string} c character
 * @returns {string} regexp-escaped character
 */
const quoteRegExpChar = (c) => (/[$()*+\-./?[\\\]^{|}]/.test(c) ? `\\${c}` : c);

/**
 * POSIX classes such as `[:digit:]` as `path.matchesGlob` reads them, with their members as regexp source and whether the
 * class matches what is not listed; an unknown name is no class. `[:print:]` follows `fnmatch(3)`, as minimatch lists
 * only `\p{C}` for it.
 * @type {Record<string, [string, boolean]>}
 */
const POSIX_CHARACTER_CLASSES = {
	"[:alnum:]": ["\\p{L}\\p{Nl}\\p{Nd}", false],
	"[:alpha:]": ["\\p{L}\\p{Nl}", false],
	"[:ascii:]": ["\\x00-\\x7f", false],
	"[:blank:]": ["\\p{Zs}\\t", false],
	"[:cntrl:]": ["\\p{Cc}", false],
	"[:digit:]": ["\\p{Nd}", false],
	"[:graph:]": ["\\p{Z}\\p{C}", true],
	"[:lower:]": ["\\p{Ll}", false],
	"[:print:]": ["\\p{C}", true],
	"[:punct:]": ["\\p{P}", false],
	"[:space:]": ["\\p{Z}\\t\\r\\n\\v\\f", false],
	"[:upper:]": ["\\p{Lu}", false],
	"[:word:]": ["\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}", false],
	"[:xdigit:]": ["A-Fa-f0-9", false]
};

/**
 * @param {string} str string
 * @param {number} i index inside a character class
 * @returns {string | null} the POSIX class starting at the index, as `[:digit:]`
 */
const posixCharacterClassAt = (str, i) => {
	if (str[i] !== "[" || str[i + 1] !== ":") return null;
	for (const name of Object.keys(POSIX_CHARACTER_CLASSES)) {
		if (str.startsWith(name, i)) return name;
	}
	return null;
};

/**
 * Skips a character class: a `]` right after the `[`, or after its `!`/`^`, is
 * a member rather than the terminator, and so is the `]` of a POSIX class.
 * @param {string} str string
 * @param {number} start index of the `[`
 * @returns {number} index of the closing `]`, or `start` when unterminated
 */
const skipCharacterClass = (str, start) => {
	let i = start + 1;
	if (str[i] === "!" || str[i] === "^") i++;
	if (str[i] === "]") i++;
	while (i < str.length && str[i] !== "]") {
		const posixClass = posixCharacterClassAt(str, i);
		i += posixClass ? posixClass.length : str[i] === "\\" ? 2 : 1;
	}
	return i < str.length ? i : start;
};

// a POSIX class compiles to `\p{...}`, which needs the `u` flag
const UNICODE_PROPERTY_SOURCE_REGEXP = /(?:^|[^\\])(?:\\\\)*\\p\{/;

/**
 * Compiles a glob regexp source, with the `u` flag when a POSIX class needs
 * it. A `u` regexp only allows `\-` inside a class, so it is unescaped elsewhere.
 * @param {string} source regexp source
 * @param {string=} flags flags
 * @returns {RegExp} regexp
 */
const compileGlobRegExp = (source, flags = "") => {
	if (!UNICODE_PROPERTY_SOURCE_REGEXP.test(source)) {
		return new RegExp(source, flags);
	}
	let unicodeSource = "";
	let inClass = false;
	for (let i = 0; i < source.length; i++) {
		const c = source[i];
		if (c === "\\") {
			const next = source[i + 1];
			unicodeSource += next === "-" && !inClass ? next : c + next;
			i++;
		} else {
			if (c === "[") inClass = true;
			else if (c === "]") inClass = false;
			unicodeSource += c;
		}
	}
	return new RegExp(unicodeSource, `${flags}u`);
};

// Brace groups multiply: past this many globs a pattern is un-compilable.
const MAX_GLOB_BRACE_EXPANSIONS = 1024;

/**
 * Pushes the brace-free globs of `glob` onto `result`, stopping once there
 * are more than `MAX_GLOB_BRACE_EXPANSIONS`.
 * @param {string} glob glob
 * @param {string[]} result brace-free globs so far
 * @returns {boolean} false when the expansion went past the limit
 */
const pushGlobBraceExpansions = (glob, result) => {
	let braceStart = -1;
	let braceEnd = -1;
	let depth = 0;
	for (let i = 0; i < glob.length; i++) {
		const c = glob[i];
		if (c === "\\") {
			i++;
		} else if (c === "[") {
			i = skipCharacterClass(glob, i);
		} else if (c === "{") {
			if (depth === 0) braceStart = i;
			depth++;
		} else if (c === "}") {
			if (depth === 0) {
				return pushGlobBraceExpansions(
					`${glob.slice(0, i)}\\}${glob.slice(i + 1)}`,
					result
				);
			}
			if (--depth === 0) {
				braceEnd = i;
				break;
			}
		}
	}
	if (braceStart === -1) {
		result.push(glob);
		return result.length <= MAX_GLOB_BRACE_EXPANSIONS;
	}
	if (braceEnd === -1) {
		return pushGlobBraceExpansions(
			`${glob.slice(0, braceStart)}\\{${glob.slice(braceStart + 1)}`,
			result
		);
	}
	const prefix = glob.slice(0, braceStart);
	const suffix = glob.slice(braceEnd + 1);
	const inner = glob.slice(braceStart + 1, braceEnd);
	/** @type {string[]} */
	const alternatives = [];
	let altStart = 0;
	let altDepth = 0;
	for (let i = 0; i < inner.length; i++) {
		const c = inner[i];
		if (c === "\\") {
			i++;
		} else if (c === "[") {
			i = skipCharacterClass(inner, i);
		} else if (c === "{") {
			altDepth++;
		} else if (c === "}") {
			altDepth--;
		} else if (c === "," && altDepth === 0) {
			alternatives.push(inner.slice(altStart, i));
			altStart = i + 1;
		}
	}
	alternatives.push(inner.slice(altStart));
	for (const alt of alternatives) {
		if (!pushGlobBraceExpansions(`${prefix}${alt}${suffix}`, result)) {
			return false;
		}
	}
	return true;
};

/**
 * Expands `{a,b}` alternations (escape- and class-aware, nested) into
 * brace-free globs; unmatched braces are kept as literal characters. A `,`
 * inside a class is a member, as `braces` and picomatch read it, so
 * `import.meta.glob` patterns mean here what they mean to fast-glob.
 * @param {string} glob glob
 * @returns {string[] | null} brace-free globs, null when there are too many
 */
const expandGlobBraces = (glob) => {
	/** @type {string[]} */
	const result = [];
	return pushGlobBraceExpansions(glob, result) ? result : null;
};

/**
 * watchpack compiles `?` to a bare `.` (its only other unescaped dot is the
 * `(.*)` of a trailing globstar, which is kept so it spans separators);
 * restrict `?` to a single non-separator character.
 * @param {string} source regexp source
 * @returns {string} fixed regexp source
 */
const fixupGlobRegExpSource = (source) =>
	source.replace(/\\[\s\S]|\(\.\*\)|\./g, (m) => (m === "." ? "[^/]" : m));

/**
 * Converts a brace-free glob into a regexp source. Escapes and character
 * classes are translated here (watchpack mishandles `?`/`!` inside classes);
 * remaining runs go through watchpack's glob-to-regexp core.
 * @param {string} glob brace-free glob
 * @returns {string} regexp source without anchors
 */
const braceFreeGlobToRegExpSource = (glob) => {
	let source = "";
	let runStart = 0;
	/**
	 * @param {number} end run end index
	 */
	const flushRun = (end) => {
		if (runStart < end) {
			const run = glob.slice(runStart, end);
			// A run with more pattern after it is translated as if followed by a
			// literal, so a `**` in it keeps to whole directories.
			const translated =
				end < glob.length
					? getGlobToRegExpSource()(`${run}x`).slice(0, -1)
					: getGlobToRegExpSource()(run);
			source += fixupGlobRegExpSource(translated);
		}
	};
	for (let i = 0; i < glob.length; i++) {
		const c = glob[i];
		if (c === "\\") {
			flushRun(i);
			source += quoteRegExpChar(i + 1 < glob.length ? glob[i + 1] : "\\");
			i++;
			runStart = i + 1;
		} else if (c === "[") {
			const negated = glob[i + 1] === "!" || glob[i + 1] === "^";
			const bodyStart = i + (negated ? 2 : 1);
			const end = skipCharacterClass(glob, i);
			flushRun(i);
			if (end === i) {
				// unterminated class: literal `[`
				source += "\\[";
				runStart = i + 1;
				continue;
			}
			let body = "";
			// members of negated POSIX classes, as `[:graph:]`
			let negatedMembers = "";
			let hasPosixClass = false;
			let matchesNothing = false;
			let afterPosixClass = false;
			let rangeDash = -1;
			for (let j = bodyStart; j < end; j++) {
				const bc = glob[j];
				const posixClass = posixCharacterClassAt(glob, j);
				if (posixClass) {
					// as in minimatch, a range ending at a class, as `[a-[:digit:]]`, matches nothing
					if (rangeDash === j - 1) matchesNothing = true;
					const [members, negatedClass] = POSIX_CHARACTER_CLASSES[posixClass];
					if (negatedClass) negatedMembers += members;
					else body += members;
					hasPosixClass = true;
					afterPosixClass = true;
					j += posixClass.length - 1;
					continue;
				}
				if (bc === "\\" && j + 1 < end) {
					body += quoteRegExpChar(glob[j + 1]);
					j++;
				} else if (bc === "]" || bc === "\\" || bc === "[") {
					body += `\\${bc}`;
				} else if (bc === "-" && afterPosixClass) {
					// a `-` right after a class is a member, not a range
					body += "\\-";
				} else {
					if (bc === "-" && j > bodyStart && j + 1 < end) rangeDash = j;
					body += bc;
				}
				afterPosixClass = false;
			}
			if (matchesNothing) {
				source += "(?!)";
			} else if (hasPosixClass) {
				// combined as minimatch combines them; `(?!/)` keeps a class such as
				// `[:punct:]` from matching a path separator
				const listed = body && `[${negated ? "^/" : ""}${body}]`;
				const unlisted =
					negatedMembers && `[${negated ? "" : "^/"}${negatedMembers}]`;
				source += `(?!/)${
					listed && unlisted ? `(?:${listed}|${unlisted})` : listed || unlisted
				}`;
			} else {
				// negated glob classes must not cross a path separator
				source += `[${negated ? "^/" : ""}${body}]`;
			}
			i = end;
			runStart = end + 1;
		}
	}
	flushRun(glob.length);
	return source;
};

/**
 * @param {string} pattern glob pattern
 * @param {boolean} caseSensitive case sensitive
 * @returns {RegExp | null} anchored regexp, null for un-compilable patterns
 */
const globToRegExp = (pattern, caseSensitive) => {
	const globs = expandGlobBraces(pattern);
	if (globs === null) return null;
	const sources = globs.map(braceFreeGlobToRegExpSource);
	const source = sources.length === 1 ? sources[0] : `(?:${sources.join("|")})`;
	try {
		return compileGlobRegExp(`^${source}$`, caseSensitive ? "" : "i");
	} catch (_err) {
		return null;
	}
};

/**
 * @param {string} pattern pattern
 * @param {string} str path
 * @param {GlobMatchOptions=} options options
 * @returns {boolean} matches
 */
const globMatchWithOptions = (pattern, str, options = {}) => {
	const regexp = globToRegExp(pattern, options.caseSensitive !== false);
	return regexp !== null && regexp.test(str);
};

// a segment starting with a dot is only reachable by a pattern spelling it out
const NON_DOT_PREFIX = "(?!\\.)";
const NON_DOT_TRAVERSAL_PREFIX = "(?!\\.\\.?(?:/|$))";
// the same, applied only where a segment starts
const SEGMENT_START_TRAVERSAL_PREFIX = "(?!(?<![^/])\\.\\.?(?:/|$))";
const NON_DOT_SEGMENT = "(?!\\.)[^/]+";
const CONSECUTIVE_STARS_REGEXP = /\*{2,}/g;
// a `//`, `/./` or `/../` the path has to lose before it can be matched
const UNNORMALIZED_PATH_REGEXP = /\/\/|(?:^|\/)\.\.?(?:\/|$)/;
// a Windows drive, which a following `..` can't remove
const DRIVE_SEGMENT_REGEXP = /^[a-z]:$/i;

/**
 * Resolves a pattern's or a path's segments as `path.matchesGlob` does: drops `.` and empty segments, keeping the first and
 * last, and removes `<name>/..` unless the name is `.`, `..`, `**` or a drive.
 * @param {string[]} parts segments
 * @returns {string[]} normalized segments
 */
const optimizeGlobSegments = (parts) => {
	let changed = false;
	do {
		changed = false;
		for (let i = 1; i < parts.length - 1; i++) {
			if (parts[i] === "." || parts[i] === "") {
				parts.splice(i, 1);
				i--;
				changed = true;
			}
		}
		if (
			parts[0] === "." &&
			parts.length === 2 &&
			(parts[1] === "." || parts[1] === "")
		) {
			parts.pop();
			changed = true;
		}
		let dd = 0;
		while ((dd = parts.indexOf("..", dd + 1)) !== -1) {
			const prev = parts[dd - 1];
			if (
				prev &&
				prev !== "." &&
				prev !== ".." &&
				prev !== "**" &&
				!DRIVE_SEGMENT_REGEXP.test(prev)
			) {
				parts.splice(dd - 1, 2);
				if (parts.length === 0) parts.push("");
				dd -= 2;
				changed = true;
			}
		}
	} while (changed);
	return parts.length === 0 ? [""] : parts;
};

/**
 * Rewrites `<pre>/**\/../<a>/<b>/<rest>` as `<pre>/../<a>/<b>/<rest>` and `<pre>/**\/<a>/<b>/<rest>`, as `path.matchesGlob`
 * does before matching, where `<a>` and `<b>` are names other than `.` and `..`.
 * @param {string[]} globs brace-free globs
 * @returns {string[] | null} globs with no such `**\/..`, null when there are too many
 */
const expandGlobstarParents = (globs) => {
	if (globs.every((glob) => !glob.includes("**/"))) return globs;
	/** @type {string[][]} */
	const pending = globs.map((glob) => glob.split("/"));
	/** @type {string[]} */
	const result = [];
	while (pending.length > 0) {
		const parts = optimizeGlobSegments(/** @type {string[]} */ (pending.pop()));
		let split = false;
		for (let gs = parts.indexOf("**"); gs !== -1;) {
			while (parts[gs + 1] === "**") parts.splice(gs + 1, 1);
			const next = parts[gs + 2];
			const after = parts[gs + 3];
			if (
				parts[gs + 1] === ".." &&
				next &&
				next !== "." &&
				next !== ".." &&
				after &&
				after !== "." &&
				after !== ".."
			) {
				const other = [...parts.slice(0, gs), "**", ...parts.slice(gs + 2)];
				parts.splice(gs, 1);
				pending.push(other, parts);
				split = true;
				break;
			}
			gs = parts.indexOf("**", gs + 1);
		}
		if (!split) result.push(parts.join("/"));
		if (result.length + pending.length > MAX_GLOB_BRACE_EXPANSIONS) {
			return null;
		}
	}
	return result;
};

/**
 * @param {string} segment segment
 * @param {number} start index of the `(`
 * @returns {number} index of the matching `)`, -1 when unmatched
 */
const findExtendedGlobEnd = (segment, start) => {
	let depth = 0;
	for (let i = start; i < segment.length; i++) {
		const c = segment[i];
		if (c === "[") {
			i = skipCharacterClass(segment, i);
		} else if (c === "(") {
			depth++;
		} else if (c === ")" && --depth === 0) {
			return i;
		}
	}
	return -1;
};

/**
 * @param {string} inner group body
 * @returns {string[]} top-level `|` alternatives
 */
const splitExtendedGlobAlternatives = (inner) => {
	/** @type {string[]} */
	const alternatives = [];
	let start = 0;
	let depth = 0;
	for (let i = 0; i < inner.length; i++) {
		const c = inner[i];
		if (c === "[") {
			i = skipCharacterClass(inner, i);
		} else if (c === "(") {
			depth++;
		} else if (c === ")") {
			depth--;
		} else if (c === "|" && depth === 0) {
			alternatives.push(inner.slice(start, i));
			start = i + 1;
		}
	}
	alternatives.push(inner.slice(start));
	return alternatives;
};

/**
 * @param {string} segment segment
 * @returns {number} index of the first extended glob prefix, -1 when there is none
 */
const findExtendedGlobStart = (segment) => {
	for (let i = 0; i < segment.length - 1; i++) {
		const c = segment[i];
		if (c === "[") {
			i = skipCharacterClass(segment, i);
		} else if (
			segment[i + 1] === "(" &&
			(c === "?" || c === "*" || c === "+" || c === "@" || c === "!")
		) {
			return i;
		}
	}
	return -1;
};

/**
 * @param {string} segment segment
 * @param {number} i index
 * @returns {boolean} whether an extended glob, as `@(a|b)`, starts at the index
 */
const isExtendedGlobAt = (segment, i) =>
	segment[i + 1] === "(" &&
	"?*+@!".includes(segment[i]) &&
	findExtendedGlobEnd(segment, i + 1) !== -1;

/**
 * Reads the token at the index as minimatch does: a class of one character,
 * as `[.]` or `[.-.]`, is that literal character rather than magic.
 * @param {string} segment segment without extended globs at the index
 * @param {number} i index
 * @returns {{ end: number, literal: string | null }} index after the token, and its character, null when the token is magic
 */
const readSegmentToken = (segment, i) => {
	const c = segment[i];
	if (c === "*" || c === "?") return { end: i + 1, literal: null };
	const close = c === "[" ? skipCharacterClass(segment, i) : i;
	if (close === i) return { end: i + 1, literal: c };
	const body = segment.slice(i + 1, close);
	const single =
		body[0] !== "!" &&
		body[0] !== "^" &&
		(body.length === 1 ||
			(body.length === 3 && body[1] === "-" && body[0] === body[2]));
	return { end: close + 1, literal: single ? body[0] : null };
};

/**
 * Returns the guard `path.matchesGlob` puts before a segment: magic first
 * never matches a leading dot, and one or two dots followed by magic never
 * match `.` or `..`. A leading extended glob guards its own alternatives.
 * @param {string} segment segment without separators
 * @returns {string} regexp source of the guard, empty when none applies
 */
const segmentStartGuard = (segment) => {
	let i = 0;
	let dots = 0;
	while (i < segment.length && !isExtendedGlobAt(segment, i)) {
		const { end, literal } = readSegmentToken(segment, i);
		if (literal === null) {
			return dots === 0 ? NON_DOT_PREFIX : NON_DOT_TRAVERSAL_PREFIX;
		}
		if (literal !== "." || ++dots > 2) return "";
		i = end;
	}
	return "";
};

/**
 * Whether the segment matches an empty path segment, which only the extended
 * globs that quantify their group do - `!(x)/a` matches `/a`, `@(a|)/a` does
 * not, and neither does a bare `*`.
 * @param {string} segment segment without separators
 * @returns {boolean} segment may match nothing
 */
const segmentGlobMatchesEmpty = (segment) => {
	if (segment === "") return true;
	if (findExtendedGlobStart(segment) !== 0) return false;
	const type = segment[0];
	if (type !== "!" && type !== "*" && type !== "?") return false;
	const end = findExtendedGlobEnd(segment, 1);
	return end !== -1 && segmentGlobMatchesEmpty(segment.slice(end + 1));
};

/**
 * Compiles one path segment, extended globs (`+(a|b)`, `!(a)`, ...) included.
 * `!(a)` is "anything but `a`", so it is a lookahead over what the rest of the
 * segment matches, not over `a` alone.
 * @param {string} segment segment without separators
 * @param {boolean=} atStart whether the segment starts a path segment, where a leading extended glob guards its alternatives and the first repetition against a leading dot
 * @returns {string} regexp source
 */
const segmentGlobToRegExpSource = (segment, atStart = false) => {
	const start = findExtendedGlobStart(segment);
	const end = start === -1 ? -1 : findExtendedGlobEnd(segment, start + 1);
	if (end === -1) {
		// no extended glob here, and `**` within a segment is a plain `*`
		return braceFreeGlobToRegExpSource(
			segment.replace(CONSECUTIVE_STARS_REGEXP, "*")
		);
	}
	const prefix = segmentGlobToRegExpSource(segment.slice(0, start));
	const rest = segmentGlobToRegExpSource(segment.slice(end + 1));
	const type = segment[start];
	const guarded = atStart && start === 0;
	const allAlternatives = splitExtendedGlobAlternatives(
		segment.slice(start + 2, end)
	);
	// a group spanning the whole segment drops its empty alternatives, except
	// in a negation, where `!(|a)` still refuses an empty segment
	const nonEmpty =
		guarded && type !== "!" && end === segment.length - 1
			? allAlternatives.filter(Boolean)
			: allAlternatives;
	const alternatives = nonEmpty.length > 0 ? nonEmpty : allAlternatives;
	const group = `(?:${alternatives
		.map((alternative) => segmentGlobToRegExpSource(alternative))
		.join("|")})`;
	const firstGroup =
		guarded && type !== "!"
			? `(?:${alternatives
					.map(
						(alternative) =>
							segmentStartGuard(alternative) +
							segmentGlobToRegExpSource(alternative, true)
					)
					.join("|")})`
			: group;
	// only the first repetition is guarded, so `*(?)` still matches `x.y`, but
	// a later one at the segment start still can't match all of `.` or `..`
	const laterGroup =
		firstGroup === group
			? group
			: `(?:${alternatives
					.map(
						(alternative) =>
							(segmentStartGuard(alternative) &&
								SEGMENT_START_TRAVERSAL_PREFIX) +
							segmentGlobToRegExpSource(alternative)
					)
					.join("|")})`;
	const repeated = `${firstGroup}${laterGroup}*`;
	switch (type) {
		case "?":
			return `${prefix}${firstGroup}?${rest}`;
		case "*":
			return firstGroup === group
				? `${prefix}${group}*${rest}`
				: `${prefix}(?:${repeated})?${rest}`;
		case "+":
			return firstGroup === group
				? `${prefix}${group}+${rest}`
				: `${prefix}${repeated}${rest}`;
		case "@":
			return `${prefix}${firstGroup}${rest}`;
		default:
			return `${prefix}(?!${group}${rest}(?:/|$))${
				guarded ? NON_DOT_PREFIX : ""
			}[^/]*?${rest}`;
	}
};

/**
 * Compiles one brace-free `/`-separated glob to a regexp source with
 * `path.matchesGlob` semantics: `*`, `?` and classes stay within a segment,
 * a whole-segment `**` spans segments, and neither crosses a dot segment.
 * @param {string} glob brace-free glob
 * @param {boolean} lazy whether `**` spans as few segments as it can
 * @returns {string} regexp source without anchors
 */
const braceFreeGlobToPathRegExpSource = (glob, lazy) => {
	// `**/**` matches what `**` does; adjacent `**` groups would backtrack
	// quadratically on a path the rest of the glob fails
	const segments = optimizeGlobSegments(glob.split("/")).filter(
		(segment, i, all) => segment !== "**" || all[i + 1] !== "**"
	);
	// the root alone, whose two empty segments would each add a separator
	if (segments.length === 2 && segments[0] === "" && segments[1] === "") {
		return "/";
	}
	const repeat = lazy ? "*?" : "*";
	let source = "";
	let needSeparator = false;
	for (let i = 0; i < segments.length; i++) {
		const segment = segments[i];
		const isLast = i === segments.length - 1;
		if (segment === "") {
			// leading separator (absolute) and trailing one (directory)
			source += "/";
			continue;
		}
		if (segment === "**") {
			// a leading `**` spans the root: `/` or the `//` a UNC path opens with
			const root = i === 0 ? "/{0,2}" : "/?";
			source += isLast
				? `${
						needSeparator ? "/" : i === 0 ? root : ""
					}(?:${NON_DOT_SEGMENT}(?:/${NON_DOT_SEGMENT})*)?`
				: needSeparator
					? `(?:/${NON_DOT_SEGMENT})${repeat}`
					: `${root}(?:${NON_DOT_SEGMENT}/)${repeat}`;
			needSeparator = !isLast && needSeparator;
			continue;
		}
		if (needSeparator) source += "/";
		// a segment matches at least one character
		if (!segmentGlobMatchesEmpty(segment)) source += "(?=[^/])";
		source += segmentStartGuard(segment);
		source += segmentGlobToRegExpSource(segment, true);
		needSeparator = true;
	}
	// a pattern without a trailing separator still matches a directory path
	return glob.endsWith("/") ? source : `${source}/?`;
};

/**
 * @param {string} pattern glob pattern
 * @returns {string | null} regexp source matching a normalized path, unanchored, null when its braces expand to too many globs
 */
const pathGlobToRegExpSource = (pattern) => {
	let normalizedPattern = normalizePathSeparatorsForPath(pattern);
	while (normalizedPattern.startsWith("./")) {
		normalizedPattern = normalizedPattern.slice(2);
	}
	if (
		!ABSOLUTE_PATH_REGEXP.test(normalizedPattern) &&
		!normalizedPattern.startsWith("**/")
	) {
		normalizedPattern = `**/${normalizedPattern}`;
	}
	const braceFree = expandPathGlobBraces(normalizedPattern);
	const globs = braceFree && expandGlobstarParents(braceFree);
	if (!globs) return null;
	const sources = globs.map((glob) =>
		braceFreeGlobToPathRegExpSource(glob, false)
	);
	return sources.length === 1 ? sources[0] : `(?:${sources.join("|")})`;
};

// a separator in a path regexp source, which a native path may spell `\`
const PATH_SOURCE_SEPARATOR_REGEXP = /\\[\s\S]|\[\^\/|\//g;
/** @type {Record<string, string>} */
const PATH_SOURCE_SEPARATORS = { "/": "[\\\\/]", "[^/": "[^\\\\/" };

// a stand-in no path holds for the `[{]` that `webpack.util.glob.escape` writes
const ESCAPED_OPEN_BRACE = "\0o";
const ESCAPED_OPEN_BRACE_REGEXP = /\[\{\]/g;
// what stays of a brace once the expansion is done: a literal for the brace-free glob compiler
const LITERAL_BRACE_REGEXP = /\0o|[{}]/g;
const NUMERIC_SEQUENCE_REGEXP = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/;
const ALPHA_SEQUENCE_REGEXP = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/;
const PADDED_NUMBER_REGEXP = /^-?0\d/;
const BRACE_GROUP_REGEXP = /\{(?:(?!\{)[\s\S])*\}/;

/** @typedef {{ pre: string, body: string, post: string }} BraceGroup */

/**
 * Finds the first `{...}` group the way the `balanced-match` package does.
 * @param {string} str string
 * @returns {BraceGroup | undefined} the group with the text around it
 */
const findBraceGroup = (str) => {
	let ai = str.indexOf("{");
	let bi = str.indexOf("}", ai + 1);
	if (ai < 0 || bi <= 0) return;
	/** @type {number[]} */
	const begs = [];
	let left = str.length;
	/** @type {number | undefined} */
	let right;
	/** @type {[number, number] | undefined} */
	let result;
	let i = ai;
	while (i >= 0 && !result) {
		if (i === ai) {
			begs.push(i);
			ai = str.indexOf("{", i + 1);
		} else if (begs.length === 1) {
			result = [/** @type {number} */ (begs.pop()), bi];
		} else {
			const beg = begs.pop();
			if (beg !== undefined && beg < left) {
				left = beg;
				right = bi;
			}
			bi = str.indexOf("}", i + 1);
		}
		i = ai < bi && ai >= 0 ? ai : bi;
	}
	// a `{` with a `}` after it always ends in a group
	if (begs.length && right !== undefined) result = [left, right];
	const [start, end] = /** @type {[number, number]} */ (result);
	return {
		pre: str.slice(0, start),
		body: str.slice(start + 1, end),
		post: str.slice(end + 1)
	};
};

/**
 * Splits a group's body at its top-level commas, as the `brace-expansion` package does.
 * @param {string} str body
 * @returns {string[]} alternatives
 */
const splitBraceAlternatives = (str) => {
	if (!str) return [""];
	const group = findBraceGroup(str);
	if (!group) return str.split(",");
	const parts = group.pre.split(",");
	parts[parts.length - 1] += `{${group.body}}`;
	const postParts = splitBraceAlternatives(group.post);
	if (group.post.length) {
		parts[parts.length - 1] += postParts.shift();
		for (const part of postParts) parts.push(part);
	}
	return parts;
};

/**
 * @param {string} str sequence bound
 * @returns {number} its number, or a letter's char code
 */
const braceSequenceBound = (str) =>
	Number.isNaN(Number(str)) ? str.charCodeAt(0) : Number.parseInt(str, 10);

/**
 * Expands `{1..3}`, `{01..10..2}` or `{a..e}` the way the `brace-expansion` package does.
 * @param {string} body sequence body
 * @param {boolean} isAlpha true for a letter sequence
 * @returns {string[]} the values
 */
const expandBraceSequence = (body, isAlpha) => {
	const bounds = body.split("..");
	const from = braceSequenceBound(bounds[0]);
	const to = braceSequenceBound(bounds[1]);
	const width = Math.max(bounds[0].length, bounds[1].length);
	let step =
		bounds.length === 3
			? Math.max(Math.abs(braceSequenceBound(bounds[2])), 1)
			: 1;
	const reverse = to < from;
	if (reverse) step = -step;
	const pad = bounds.some((bound) => PADDED_NUMBER_REGEXP.test(bound));
	/** @type {string[]} */
	const values = [];
	for (
		let i = from;
		(reverse ? i >= to : i <= to) && values.length <= MAX_GLOB_BRACE_EXPANSIONS;
		i += step
	) {
		let value;
		if (isAlpha) {
			value = String.fromCharCode(i);
			if (value === "\\") value = "";
		} else {
			value = String(i);
			if (pad && value.length < width) {
				const zeros = "0".repeat(width - value.length);
				value = i < 0 ? `-${zeros}${value.slice(1)}` : `${zeros}${value}`;
			}
		}
		values.push(value);
	}
	return values;
};

/**
 * @param {string[]} acc expansions so far
 * @param {string} pre text after each of them
 * @param {string[]} values values after the text
 * @returns {string[]} every combination
 */
const combineBraceExpansions = (acc, pre, values) => {
	/** @type {string[]} */
	const out = [];
	for (const head of acc) {
		for (const value of values) {
			out.push(head + pre + value);
			if (out.length > MAX_GLOB_BRACE_EXPANSIONS) return out;
		}
	}
	return out;
};

/**
 * Tells whether `index` falls inside a character class of `glob`, read as `skipCharacterClass` reads one.
 * @param {string} glob glob
 * @param {number} index position in `glob`
 * @returns {boolean} true when a class opened before `index` closes after it
 */
const isInCharacterClass = (glob, index) => {
	for (let i = 0; i < index; i++) {
		if (glob[i] === "\\") {
			i++;
		} else if (glob[i] === "[") {
			const end = skipCharacterClass(glob, i);
			if (end > index) return true;
			i = end;
		}
	}
	return false;
};

/**
 * Port of the `brace-expansion` package's expansion, which `path.matchesGlob` applies before matching, except that a
 * single-item group `{b}` means `b`. Its dropping of empty expansions is left out: a path glob has a root, a `**\/` or
 * a `/` outside its braces, so none is empty.
 * @param {string} str glob
 * @returns {string[]} brace-free globs, cut short once past `MAX_GLOB_BRACE_EXPANSIONS`
 */
const expandBracesAsNode = (str) => {
	let acc = [""];
	for (;;) {
		const group = findBraceGroup(str);
		if (!group) return combineBraceExpansions(acc, str, [""]);
		const { pre, body, post } = group;
		const isAlphaSequence = ALPHA_SEQUENCE_REGEXP.test(body);
		const isSequence = isAlphaSequence || NUMERIC_SEQUENCE_REGEXP.test(body);
		// WHY: Node.js keeps a single-item group such as `{b}` literal, but webpack has always read it as `b`.
		// Reading it literally would silently change what an existing `output.clean.keep` glob protects (so files get
		// deleted) or what a `SourceMapDevToolPlugin` `exclude` glob hides (so sources get emitted). Inside a class, as in
		// `[{}]`, such a group stays literal, as both webpack and Node.js have always read it.
		const isSingleItem = !isSequence && !body.includes(",");
		if (
			isSingleItem
				? isInCharacterClass(acc[0] + str, acc[0].length + pre.length)
				: pre.endsWith("$")
		) {
			acc = combineBraceExpansions(acc, `${pre}{${body}}`, [""]);
			if (!post.length) break;
			str = post;
			continue;
		}
		/** @type {string[]} */
		let values;
		if (isSequence) {
			values = expandBraceSequence(body, isAlphaSequence);
		} else {
			const alternatives = isSingleItem ? [body] : splitBraceAlternatives(body);
			values = [];
			for (const alternative of alternatives) {
				for (const value of expandBracesAsNode(alternative)) values.push(value);
			}
		}
		acc = combineBraceExpansions(acc, pre, values);
		if (!post.length) break;
		str = post;
	}
	return acc;
};

/**
 * Expands the braces of a path glob as `path.matchesGlob` does, except that `[{]` stays a literal `{` (Node.js has no
 * escape for one, and `webpack.util.glob.escape` needs it) and a single-item group `{b}` means `b`.
 * @param {string} glob glob with `/` separators
 * @returns {string[] | null} brace-free globs, null when there are too many
 */
const expandPathGlobBraces = (glob) => {
	if (!BRACE_GROUP_REGEXP.test(glob)) return [glob];
	const str = glob.replace(ESCAPED_OPEN_BRACE_REGEXP, ESCAPED_OPEN_BRACE);
	const globs = expandBracesAsNode(str);
	if (globs.length > MAX_GLOB_BRACE_EXPANSIONS) return null;
	return globs.map((brace) =>
		brace.replace(LITERAL_BRACE_REGEXP, (match) =>
			match === ESCAPED_OPEN_BRACE ? "[{]" : `\\${match}`
		)
	);
};

/**
 * @param {string} source regexp source over `/`-separated paths
 * @returns {string} the same source, also accepting `\` as a separator
 */
const toNativePathSource = (source) =>
	source.replace(
		PATH_SOURCE_SEPARATOR_REGEXP,
		(match) => PATH_SOURCE_SEPARATORS[match] || match
	);

/**
 * Compiles a glob into a matcher over OS-independent paths: `\` is a path
 * separator in both the pattern and the tested path (never an escape, so a
 * pattern built with `path.resolve` works everywhere; use `[*]` to match a
 * literal `*`), and a relative pattern matches at any depth. Matching follows
 * `path.matchesGlob`, except where its minimatch shows through - see the
 * divergences listed above the corpus in `test/unitCases/globUtils.unittest.js`.
 * @param {string} pattern glob pattern
 * @param {GlobMatchOptions=} options options
 * @returns {((str: string) => boolean) | null} matcher, null for un-compilable patterns
 */
const createPathGlobMatcher = (pattern, options = {}) => {
	const source = pathGlobToRegExpSource(pattern);
	if (source === null) return null;
	/** @type {RegExp} */
	let regexp;
	try {
		regexp = compileGlobRegExp(
			`^${source}$`,
			options.caseSensitive === false ? "i" : ""
		);
	} catch (_err) {
		return null;
	}
	return (str) => {
		const normalizedPath = normalizePathSeparatorsForPath(str);
		return regexp.test(
			UNNORMALIZED_PATH_REGEXP.test(normalizedPath)
				? optimizeGlobSegments(normalizedPath.split("/")).join("/")
				: normalizedPath
		);
	};
};

/**
 * @param {GlobMatcher[]} positive patterns that select
 * @param {GlobMatcher[]} negative patterns that subtract
 * @returns {GlobMatcher} matcher
 */
const combineGlobMatchers = (positive, negative) => {
	/** @type {GlobMatcher} */
	const matchPositive =
		positive.length === 0
			? () => true
			: positive.length === 1
				? positive[0]
				: (str) => positive.some((match) => match(str));
	if (negative.length === 0) return matchPositive;
	/** @type {GlobMatcher} */
	const matchNegative =
		negative.length === 1
			? negative[0]
			: (str) => negative.some((match) => match(str));
	return (str) => matchPositive(str) && !matchNegative(str);
};

/**
 * Compiles glob patterns into one matcher: patterns are OR-ed and a `!` prefix
 * subtracts, as in `module.rules[].glob`.
 * @param {string[]} globs glob patterns
 * @param {(pattern: string, index: number) => never} onInvalid throws for an un-compilable pattern
 * @param {GlobMatchOptions=} options options
 * @returns {GlobMatcher} matcher
 */
const compileGlobList = (globs, onInvalid, options) => {
	/** @type {GlobMatcher[]} */
	const positive = [];
	/** @type {GlobMatcher[]} */
	const negative = [];
	for (let i = 0; i < globs.length; i++) {
		const pattern = globs[i];
		const negated = pattern.startsWith("!");
		const match = createPathGlobMatcher(
			negated ? pattern.slice(1) : pattern,
			options
		);
		if (match === null) onInvalid(pattern, i);
		(negated ? negative : positive).push(/** @type {GlobMatcher} */ (match));
	}
	return combineGlobMatchers(positive, negative);
};

/**
 * Throws for a glob pattern that compiles to nothing; a declaration, so a call narrows like `throw`.
 * @param {string} pattern glob pattern
 * @returns {never} never returns
 */
function throwInvalidGlob(pattern) {
	throw new Error(`Invalid glob pattern: ${pattern}`);
}

/** @type {WeakMap<GlobCondition, GlobMatcher>} */
const globConditionMatchers = new WeakMap();

/**
 * Tests a path against `{ glob }`, compiled once per condition object.
 * @param {GlobCondition} condition glob condition
 * @param {string} str path
 * @returns {boolean} true, when the path matches
 */
const matchGlobCondition = (condition, str) => {
	let match = globConditionMatchers.get(condition);
	if (match === undefined) {
		match = compileGlobList(
			Array.isArray(condition.glob) ? condition.glob : [condition.glob],
			throwInvalidGlob
		);
		globConditionMatchers.set(condition, match);
	}
	return match(str);
};

/**
 * Tests a module's `nameForCondition()` against `{ glob }`; a module without one never matches.
 * @param {GlobCondition} condition glob condition
 * @param {Module} module module
 * @returns {boolean} true, when the module matches
 */
const matchModuleGlobCondition = (condition, module) => {
	const name = module.nameForCondition();
	return name ? matchGlobCondition(condition, name) : false;
};

/**
 * Compiles each relative path of a path option as a glob, leaving absolute paths and RegExps as they are.
 * @template T, R
 * @param {(T | string)[]} paths option value
 * @param {(pattern: string) => R} compile glob compiler
 * @returns {(T | R | string)[]} paths with relative globs compiled
 */
const compileRelativeGlobPaths = (paths, compile) =>
	paths.map((item) =>
		typeof item === "string" && !ABSOLUTE_PATH_REGEXP.test(item)
			? compile(item)
			: item
	);

/**
 * Compiles a glob into a RegExp matching what `createPathGlobMatcher` matches,
 * for an option handed to code that only calls `.test()` on a native path.
 * @param {string} pattern glob pattern
 * @returns {RegExp} regexp
 */
const createPathGlobRegExp = (pattern) => {
	const source = pathGlobToRegExpSource(pattern);
	if (source === null) throwInvalidGlob(pattern);
	return compileGlobRegExp(`^${toNativePathSource(source)}$`);
};

/**
 * Compiles a relative glob into a RegExp whose first group is the outermost
 * directory it matches at the start of a path, trailing separator included - the
 * shape `snapshot.managedPaths` and its siblings read. Like `module.rules[].glob`
 * it matches at any depth, unless a leading `./` or `../` anchors it to `context`.
 * @param {string} pattern relative glob pattern
 * @param {string} context directory a `./` or `../` pattern is relative to
 * @returns {RegExp} prefix regexp
 */
const createPathGlobPrefixRegExp = (pattern, context) => {
	let glob = normalizePathSeparatorsForPath(pattern);
	let baseSource = "";
	if (glob.startsWith("./") || glob.startsWith("../")) {
		let base = context;
		for (;;) {
			if (glob.startsWith("./")) {
				glob = glob.slice(2);
			} else if (glob.startsWith("../")) {
				base = path.dirname(base);
				glob = glob.slice(3);
			} else {
				break;
			}
		}
		for (const c of path.join(base, "/")) {
			baseSource += c === "/" || c === "\\" ? "[\\\\/]" : quoteRegExpChar(c);
		}
	} else if (!glob.startsWith("**/")) {
		glob = `**/${glob}`;
	}
	if (!glob.endsWith("/")) glob += "/";
	const braceFree = expandPathGlobBraces(glob);
	const globs = braceFree && expandGlobstarParents(braceFree);
	if (!globs) throwInvalidGlob(pattern);
	const sources = globs.map((brace) =>
		braceFreeGlobToPathRegExpSource(brace, true)
	);
	const source = toNativePathSource(
		sources.length === 1 ? sources[0] : `(?:${sources.join("|")})`
	);
	return compileGlobRegExp(`^(${baseSource}${source})`);
};

/**
 * @param {string} path path
 * @param {string} baseDir base directory
 * @returns {boolean} has dot component
 */
const pathHasDotComponent = (path, baseDir) => {
	const relative = path.startsWith(baseDir) ? path.slice(baseDir.length) : path;
	const segments = relative.split("/").filter(Boolean);
	for (const segment of segments) {
		if (segment.startsWith(".")) return true;
	}
	return false;
};

/**
 * @param {string[]} patterns pattern segments
 * @param {string[]} paths path segments
 * @param {GlobMatchOptions} options options
 * @returns {boolean} matches
 */
const matchesExplicitDotSegments = (patterns, paths, options) => {
	// Memoize on (pattern index, path index) so many `**` stay polynomial.
	/** @type {Map<number, boolean>} */
	const memo = new Map();
	const width = paths.length + 1;
	/**
	 * @param {number} i pattern segment index
	 * @param {number} j path segment index
	 * @returns {boolean} matches
	 */
	const matchFrom = (i, j) => {
		if (i === patterns.length) return j === paths.length;
		if (j === paths.length) return false;
		const key = i * width + j;
		const cached = memo.get(key);
		if (cached !== undefined) return cached;
		const patternHead = patterns[i];
		const pathHead = paths[j];
		let result;
		if (patternHead === "**") {
			result =
				matchFrom(i + 1, j) ||
				(!pathHead.startsWith(".") && matchFrom(i, j + 1));
		} else if (pathHead.startsWith(".") && !patternHead.startsWith(".")) {
			result = false;
		} else {
			result =
				globMatchWithOptions(patternHead, pathHead, options) &&
				matchFrom(i + 1, j + 1);
		}
		memo.set(key, result);
		return result;
	};
	return matchFrom(0, 0);
};

/**
 * @param {string} pattern pattern
 * @param {string} baseDir base directory
 * @param {string} path path
 * @param {GlobMatchOptions} options options
 * @returns {boolean} has explicit dot
 */
const patternHasExplicitDotFor = (pattern, baseDir, path, options) => {
	const escapedBaseDir = escapeGlobPattern(baseDir);
	const patternSuffix =
		(pattern.startsWith(baseDir) && pattern.slice(baseDir.length)) ||
		(pattern.startsWith(escapedBaseDir) &&
			pattern.slice(escapedBaseDir.length)) ||
		pattern;
	const relative = path.startsWith(baseDir) ? path.slice(baseDir.length) : path;
	const patternSegments = patternSuffix.split("/").filter(Boolean);
	const pathSegments = relative.split("/").filter(Boolean);
	return matchesExplicitDotSegments(patternSegments, pathSegments, options);
};

/**
 * @param {string} pattern pattern
 * @param {string} path path
 * @param {string} baseDir base directory
 * @param {GlobMatchOptions=} options options
 * @returns {boolean} matches
 */
const globMatchWithExplicitDot = (pattern, path, baseDir, options = {}) => {
	const normalizedPattern = normalizePathSeparators(pattern);
	const normalizedPath = normalizePathSeparatorsForPath(path);
	const normalizedBaseDir = normalizePathSeparatorsForPath(baseDir);
	return globMatchNormalizedWithExplicitDot(
		normalizedPattern,
		normalizedPath,
		normalizedBaseDir,
		options
	);
};

/**
 * @param {string} normalizedPattern pattern
 * @param {string} normalizedPath path
 * @param {string} normalizedBaseDir base directory
 * @param {GlobMatchOptions=} options options
 * @returns {boolean} matches
 */
const globMatchNormalizedWithExplicitDot = (
	normalizedPattern,
	normalizedPath,
	normalizedBaseDir,
	options = {}
) => {
	const requireLiteralLeadingDot = options.requireLiteralLeadingDot !== false;
	if (
		requireLiteralLeadingDot &&
		pathHasDotComponent(normalizedPath, normalizedBaseDir) &&
		!patternHasExplicitDotFor(
			normalizedPattern,
			normalizedBaseDir,
			normalizedPath,
			options
		)
	) {
		return false;
	}
	return globMatchWithOptions(normalizedPattern, normalizedPath, options);
};

/**
 * @param {string} base base path
 * @param {string} subPath sub path
 * @returns {string} joined path
 */
const joinImportMetaGlobPath = (base, subPath) => {
	let normalizedSubPath = normalizePathSeparators(subPath);
	if (normalizedSubPath.startsWith("./")) {
		normalizedSubPath = normalizedSubPath.slice(2);
	}
	if (base.endsWith("/")) {
		return normalizePathSeparators(`${base}${normalizedSubPath}`);
	}
	return normalizePathSeparators(`${base}/${normalizedSubPath}`);
};

/**
 * @param {string} base base path
 * @param {string} subPath sub path
 * @returns {string} joined filesystem path
 */
const joinImportMetaGlobFsPath = (base, subPath) =>
	normalizePathSeparatorsForPath(joinPath(undefined, base, subPath));

/**
 * @param {string} context context
 * @param {string} compilerContext compiler context
 * @param {string} globPath path
 * @returns {[string, string]} base and path parts
 */
const importMetaGlobPathParts = (context, compilerContext, globPath) => {
	if (globPath.startsWith("/")) {
		return [compilerContext, globPath.slice(1)];
	}
	return [context, globPath];
};

/**
 * @typedef {object} ResolvedContextModuleGlobPattern
 * @property {string} absolutePattern
 * @property {string} base
 * @property {string} absoluteBase
 * @property {boolean} negative
 */

/**
 * @param {string} pattern pattern
 * @param {string} context context
 * @param {string} commonBase common base
 * @returns {ResolvedContextModuleGlobPattern} resolved pattern
 */
const resolveContextModuleGlobPattern = (pattern, context, commonBase) => {
	let negative = false;
	let normalizedPattern = pattern;
	if (normalizedPattern.startsWith("!")) {
		negative = true;
		normalizedPattern = normalizedPattern.slice(1);
	}
	normalizedPattern = normalizePathSeparators(normalizedPattern);
	/** @type {string} */
	let base;
	/** @type {string} */
	let patternToJoin;
	if (normalizedPattern.startsWith("/")) {
		base = inferGlobRootContext(
			commonBase,
			extractGlobBaseDir(normalizedPattern.slice(1))
		);
		patternToJoin = normalizedPattern.slice(1);
	} else {
		base = context || commonBase;
		patternToJoin = normalizedPattern;
	}
	base = normalizePathSeparatorsForPath(base);
	const escapedBase = escapeGlobPattern(base);
	const absolutePattern = normalizePathSeparators(
		path.posix.normalize(path.posix.join(escapedBase, patternToJoin))
	);
	const patternBase = extractGlobBaseDir(normalizedPattern);
	const absoluteBase = unescapeGlobPath(extractGlobBaseDir(absolutePattern));
	return {
		absolutePattern,
		base: patternBase,
		absoluteBase,
		negative
	};
};

/**
 * @param {string} commonBase common base
 * @param {string} patternBase pattern base
 * @returns {string} inferred root context
 */
const inferGlobRootContext = (commonBase, patternBase) => {
	let normalizedCommonBase = normalizePathSeparatorsForPath(commonBase);
	if (!normalizedCommonBase.endsWith("/")) {
		normalizedCommonBase += "/";
	}
	const trimmedPatternBase = patternBase.replace(/^\/+/, "");
	let matchedLen = 0;
	/** @type {number[]} */
	const indices = [];
	for (let i = 0; i <= trimmedPatternBase.length; i++) {
		indices.push(i);
	}
	for (const idx of indices) {
		if (
			!trimmedPatternBase.slice(0, idx).endsWith("/") &&
			idx !== trimmedPatternBase.length
		) {
			continue;
		}
		if (normalizedCommonBase.endsWith(trimmedPatternBase.slice(0, idx))) {
			matchedLen = idx;
		}
	}
	return normalizedCommonBase.slice(
		0,
		normalizedCommonBase.length - matchedLen
	);
};

/**
 * @param {ResolvedContextModuleGlobPattern[]} patterns patterns
 * @param {string} fallback fallback
 * @returns {string} common base directory
 */
const commonGlobBaseDir = (patterns, fallback) => {
	const positivePatterns = patterns.filter((p) => !p.negative);
	if (positivePatterns.length === 0) return fallback;
	let commonBase = positivePatterns[0].absoluteBase;
	for (const pattern of positivePatterns.slice(1)) {
		const base = pattern.absoluteBase;
		while (!base.startsWith(commonBase)) {
			const parent = path.posix.dirname(commonBase);
			if (parent === commonBase) return fallback;
			commonBase = parent.endsWith("/") ? parent : `${parent}/`;
		}
	}
	return normalizePathSeparatorsForPath(
		commonBase.endsWith("/") ? commonBase : `${commonBase}/`
	);
};

/**
 * @param {ResolvedContextModuleGlobPattern} pattern pattern
 * @param {string} normalizedPath path
 * @param {boolean} exhaustive exhaustive
 * @param {boolean} caseSensitive case sensitive
 * @returns {boolean} matches
 */
const globPatternMatches = (
	pattern,
	normalizedPath,
	exhaustive,
	caseSensitive
) =>
	globMatchNormalizedWithExplicitDot(
		pattern.absolutePattern,
		normalizedPath,
		pattern.absoluteBase,
		{ requireLiteralLeadingDot: !exhaustive, caseSensitive }
	);

/**
 * @param {ResolvedContextModuleGlobPattern[]} patterns patterns
 * @param {string} filePath path
 * @param {boolean} exhaustive exhaustive
 * @param {boolean=} caseSensitive case sensitive (default true)
 * @returns {string | undefined} user request
 */
const globUserRequest = (
	patterns,
	filePath,
	exhaustive,
	caseSensitive = true
) => {
	const normalizedPath = normalizePathSeparatorsForPath(filePath);
	const matched = patterns
		.filter((pattern) => !pattern.negative)
		.find((pattern) =>
			globPatternMatches(pattern, normalizedPath, exhaustive, caseSensitive)
		);
	if (!matched) return;
	if (
		patterns
			.filter((pattern) => pattern.negative)
			.some((pattern) =>
				globPatternMatches(pattern, normalizedPath, exhaustive, caseSensitive)
			)
	) {
		return;
	}
	const suffix = (
		normalizedPath.startsWith(matched.absoluteBase)
			? normalizedPath.slice(matched.absoluteBase.length)
			: normalizedPath
	).replace(/^\/+/, "");
	return joinImportMetaGlobPath(matched.base, suffix);
};

/**
 * @param {ResolvedContextModuleGlobPattern[]} patterns patterns
 * @param {string} commonBaseDir common base
 * @returns {boolean} recursive
 */
const globPatternsAreRecursive = (patterns, commonBaseDir) => {
	const normalizedCommonBase = normalizePathSeparatorsForPath(commonBaseDir);
	const normalizedBase = normalizedCommonBase.endsWith("/")
		? normalizedCommonBase
		: `${normalizedCommonBase}/`;
	return patterns
		.filter((pattern) => !pattern.negative)
		.some((pattern) => {
			const unescapedPattern = unescapeGlobPath(pattern.absolutePattern);
			if (unescapedPattern.includes("**")) return true;
			const suffix = unescapedPattern.startsWith(normalizedBase)
				? unescapedPattern.slice(normalizedBase.length)
				: unescapedPattern.startsWith(normalizedCommonBase)
					? unescapedPattern.slice(normalizedCommonBase.length)
					: unescapedPattern;
			return suffix.includes("/");
		});
};

/**
 * @param {string} dirname directory name
 * @returns {boolean} skipped in non-exhaustive mode
 */
const isNonExhaustiveImportMetaGlobSkippedDir = (dirname) =>
	dirname === "node_modules" || dirname.startsWith(".");

/**
 * A dot/node_modules directory is still traversed in non-exhaustive mode when
 * it lies within the literal base of some positive pattern - the user named it
 * explicitly - so combined patterns behave like that pattern used alone.
 * @param {ResolvedContextModuleGlobPattern[]} patterns patterns
 * @param {string} dirPath absolute directory path
 * @returns {boolean} directory is within a positive pattern's literal base
 */
const globPatternBaseReachesDir = (patterns, dirPath) => {
	const normalizedDir = normalizePathSeparatorsForPath(dirPath);
	const dirWithSlash = normalizedDir.endsWith("/")
		? normalizedDir
		: `${normalizedDir}/`;
	return patterns.some((pattern) => {
		if (pattern.negative) return false;
		const base = pattern.absoluteBase.endsWith("/")
			? pattern.absoluteBase
			: `${pattern.absoluteBase}/`;
		return base.startsWith(dirWithSlash);
	});
};

module.exports = {
	commonGlobBaseDir,
	compileGlobList,
	compileRelativeGlobPaths,
	createPathGlobMatcher,
	createPathGlobPrefixRegExp,
	createPathGlobRegExp,
	escapeGlobPattern,
	expandGlobstarParents,
	expandPathGlobBraces,
	extractGlobBaseDir,
	getGlobToRegExpSource,
	globMatchNormalizedWithExplicitDot,
	globMatchWithExplicitDot,
	globMatchWithOptions,
	globParentDepth,
	globPatternBaseReachesDir,
	globPatternsAreRecursive,
	globUserRequest,
	importMetaGlobPathParts,
	inferGlobRootContext,
	isNonExhaustiveImportMetaGlobSkippedDir,
	joinImportMetaGlobFsPath,
	joinImportMetaGlobPath,
	matchGlobCondition,
	matchModuleGlobCondition,
	normalizePathSeparators,
	normalizePathSeparatorsForPath,
	optimizeGlobSegments,
	patternHasExplicitDotFor,
	resolveContextModuleGlobPattern,
	unescapeGlobPath
};
