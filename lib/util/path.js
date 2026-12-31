/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { WINDOWS_PATH_SEPARATOR_REGEXP } = require("./identifier");
const { HAS_NODE_API, getEnv } = require("./nodeApi");

// The `path` functions and `file:` URL conversions of Node.js, for every runtime: the results
// match Node.js 24, Windows device and reserved names included, on Linux, macOS, Windows and in
// browsers. Without the Node.js API the current directory is the root, as in a fresh browser tab.

/**
 * @typedef {object} PathFunctions
 * @property {(path: string, suffix?: string) => string} basename last segment of a path, without `suffix`
 * @property {string} delimiter separator of `PATH` entries
 * @property {(path: string) => string} dirname directory of a path
 * @property {(path: string) => string} extname extension of a path, with its dot
 * @property {(path: string) => boolean} isAbsolute whether a path is absolute
 * @property {(...paths: string[]) => string} join joins paths and normalizes the result
 * @property {(path: string) => string} normalize normalizes a path
 * @property {(from: string, to: string) => string} relative relative path from `from` to `to`
 * @property {(...paths: string[]) => string} resolve resolves paths into an absolute path
 * @property {string} sep segment separator
 */

/**
 * @typedef {PathFunctions & { posix: PathFunctions, win32: PathFunctions }} PathApi
 */

/**
 * @typedef {object} FileUrlOptions
 * @property {boolean=} windows read or write a Windows path, by default on Windows only
 */

const IS_WINDOWS = HAS_NODE_API && process.platform === "win32";

const SLASH = 47;
const BACKSLASH = 92;
const DOT = 46;
const COLON = 58;

/**
 * Creates a `TypeError` carrying the `code` Node.js gives the same failure.
 * @param {string} code error code, such as `ERR_INVALID_ARG_TYPE`
 * @param {string} message error message
 * @returns {TypeError & { code: string }} the error
 */
const createTypeError = (code, message) => {
	const error = /** @type {TypeError & { code: string }} */ (
		new TypeError(message)
	);
	error.code = code;
	return error;
};

/** @typedef {{ constructor?: { name?: ReceivedValue } | null }} ReceivedObject an object, whose `constructor` may be anything */
/** @typedef {string | number | bigint | boolean | symbol | null | undefined | (() => void) | ReceivedObject} ReceivedValue what a JavaScript caller may pass, by `typeof` */

/**
 * Describes a value of the wrong type as the messages of Node.js do.
 * @param {ReceivedValue} value value that was received
 * @returns {string} description, such as `type number (1)`
 */
const describeReceived = (value) => {
	if (value === null || value === undefined) return String(value);
	switch (typeof value) {
		case "bigint":
			return `type bigint (${value}n)`;
		case "number":
			return `type number (${Object.is(value, -0) ? "-0" : value})`;
		case "boolean":
		case "symbol":
			return `type ${typeof value} (${String(value)})`;
		case "function":
			return `function ${value.name}`;
	}
	// WHY: `constructor` can be any value, so Node.js reads a non-empty string `name`
	// or falls back to `util.inspect(value, { depth: -1 })`, which this follows
	const owner = value.constructor;
	const name = owner ? owner.name : undefined;
	if (typeof name === "string" && name !== "") return `an instance of ${name}`;
	const prefix =
		Object.getPrototypeOf(value) === null ? "[Object: null prototype]" : "";
	if (Object.keys(value).length === 0) return prefix ? `${prefix} {}` : "{}";
	return prefix || "[Object]";
};

/**
 * Escapes one character as `util.inspect()` of Node.js does in a string.
 * @param {number} code character code
 * @returns {string} escape sequence
 */
const escapeInspected = (code) => {
	switch (code) {
		case 8:
			return "\\b";
		case 9:
			return "\\t";
		case 10:
			return "\\n";
		case 12:
			return "\\f";
		case 13:
			return "\\r";
		case 39:
			return "\\'";
		case 92:
			return "\\\\";
	}
	return `\\x${code.toString(16).toUpperCase().padStart(2, "0")}`;
};

/**
 * Quotes one line of a string as `util.inspect()` of Node.js does.
 * @param {string} line line to quote
 * @returns {string} quoted and escaped line
 */
const quoteInspected = (line) => {
	let quote = "'";
	if (line.includes("'")) {
		if (!line.includes('"')) quote = '"';
		else if (!line.includes("`") && !line.includes("${")) quote = "`";
	}
	let result = "";
	let start = 0;
	for (let index = 0; index < line.length; index++) {
		const code = line.charCodeAt(index);
		/** @type {string} */
		let escaped;
		if (
			(code === 39 && quote === "'") ||
			code === BACKSLASH ||
			code < 32 ||
			(code > 126 && code < 160)
		) {
			escaped = escapeInspected(code);
		} else if (code >= 0xd800 && code <= 0xdfff) {
			const next = line.charCodeAt(index + 1);
			if (code <= 0xdbff && next >= 0xdc00 && next <= 0xdfff) {
				index++;
				continue;
			}
			escaped = `\\u${code.toString(16)}`;
		} else {
			continue;
		}
		result += `${line.slice(start, index)}${escaped}`;
		start = index + 1;
	}
	return `${quote}${result}${line.slice(start)}${quote}`;
};

/**
 * Shows a string as the messages of Node.js do: quoted, escaped, split after each line
 * break past 76 characters (the default `breakLength` of 80, less 4), cut after 128.
 * @param {string} value string to show
 * @returns {string} shown string
 */
const inspectString = (value) => {
	/** @type {string} */
	let inspected;
	if (value.length > 76 && value.includes("\n")) {
		/** @type {string[]} */
		const lines = [];
		let start = 0;
		let end = value.indexOf("\n");
		while (end !== -1 && end + 1 < value.length) {
			lines.push(quoteInspected(value.slice(start, end + 1)));
			start = end + 1;
			end = value.indexOf("\n", start);
		}
		lines.push(quoteInspected(value.slice(start)));
		inspected = lines.join(" +\n  ");
	} else {
		inspected = quoteInspected(value);
	}
	return inspected.length > 128 ? `${inspected.slice(0, 128)}...` : inspected;
};

/**
 * Refuses a value that isn't a string, as Node.js does.
 * @param {string} value value to check
 * @param {string} name argument name for the message
 * @returns {void}
 */
const validateString = (value, name) => {
	if (typeof value !== "string") {
		throw createTypeError(
			"ERR_INVALID_ARG_TYPE",
			`The "${name}" argument must be of type string. Received ${describeReceived(
				value
			)}`
		);
	}
};

/**
 * Refuses an entry of the paths given to `resolve()` that isn't a string, as Node.js does.
 * @param {string} value value to check
 * @param {number} index index of the entry, which names it in the message only when it fails
 * @returns {void}
 */
const validatePathsEntry = (value, index) => {
	if (typeof value !== "string") validateString(value, `paths[${index}]`);
};

/**
 * Tells whether a character code separates Windows path segments.
 * @param {number} code character code
 * @returns {boolean} true for `/` and `\`
 */
const isWin32Separator = (code) => code === SLASH || code === BACKSLASH;

/**
 * Tells whether a character code is an ASCII letter, which can name a Windows drive.
 * @param {number} code character code
 * @returns {boolean} true for `A` to `Z` and `a` to `z`
 */
const isDriveLetter = (code) =>
	(code >= 65 && code <= 90) || (code >= 97 && code <= 122);

const WINDOWS_RESERVED_NAMES = new Set([
	"CON",
	"PRN",
	"AUX",
	"NUL",
	"COM1",
	"COM2",
	"COM3",
	"COM4",
	"COM5",
	"COM6",
	"COM7",
	"COM8",
	"COM9",
	"LPT1",
	"LPT2",
	"LPT3",
	"LPT4",
	"LPT5",
	"LPT6",
	"LPT7",
	"LPT8",
	"LPT9",
	"COM\u00B9",
	"COM\u00B2",
	"COM\u00B3",
	"LPT\u00B9",
	"LPT\u00B2",
	"LPT\u00B3"
]);

/**
 * Tells whether the part of a path before its first `:` is a Windows reserved device name, as Node.js 22 checks it.
 * Like Node.js, a `colonIndex` of -1 reads the path without its last character.
 * @param {string} path path to read
 * @param {number} colonIndex index of the first `:`, or -1
 * @returns {boolean} true for a name such as `CON`, `nul` or `COM1`
 */
const isWindowsReservedName = (path, colonIndex) => {
	const end = colonIndex === -1 ? path.length - 1 : colonIndex;
	if (end !== 3 && end !== 4) return false;
	return WINDOWS_RESERVED_NAMES.has(path.slice(0, end).toUpperCase());
};

// a POSIX path without these is already normalized
const DENORMALIZED_REGEXP = /\/\/|(?:^|\/)\.\.?(?:\/|$)/;
// WHY: a `/`, `\\`, `.` or `..` segment needs normalizing; a `:` names a drive,
// a device or a reserved name, which resolve by rules of their own.
const WIN32_DENORMALIZED_REGEXP = /\/|\\\\|(?:^|\\)\.\.?(?:\\|$)/;
const SLASH_GLOBAL_REGEXP = /\//g;

/**
 * Replaces every `/` with `\`.
 * @param {string} path path to convert
 * @returns {string} path with backslashes only
 */
const toBackslashes = (path) =>
	path.includes("/") ? path.replace(SLASH_GLOBAL_REGEXP, "\\") : path;

/**
 * Normalizes the segments of a path that uses one separator: drops empty and `.` segments and applies `..`.
 * @param {string} path path to normalize
 * @param {boolean} allowAboveRoot keep a leading `..` that has nothing left to remove
 * @param {number} separator character code of the separator, `/` or `\`
 * @returns {string} segments joined with the separator, without a leading or trailing one
 */
const normalizeSegments = (path, allowAboveRoot, separator) => {
	const sep = separator === SLASH ? "/" : "\\";
	let result = "";
	// segments in `result` that a `..` can remove, every one but a leading `..`
	let removable = 0;
	// kept segments not yet in `result`: one run of `path`, copied in a single slice
	let runStart = -1;
	let runEnd = -1;
	let start = 0;
	for (let index = 0; index <= path.length; index++) {
		if (index < path.length && path.charCodeAt(index) !== separator) continue;
		const size = index - start;
		if (size === 0 || (size === 1 && path.charCodeAt(start) === DOT)) {
			// empty or `.` segment
		} else if (
			size === 2 &&
			path.charCodeAt(start) === DOT &&
			path.charCodeAt(start + 1) === DOT
		) {
			if (runStart !== -1) {
				const run = path.slice(runStart, runEnd);
				result = result === "" ? run : `${result}${sep}${run}`;
				runStart = -1;
			}
			if (removable > 0) {
				const cut = result.lastIndexOf(sep);
				result = cut === -1 ? "" : result.slice(0, cut);
				removable--;
			} else if (allowAboveRoot) {
				result = result === "" ? ".." : `${result}${sep}..`;
			}
		} else {
			if (runStart === -1) {
				runStart = start;
			} else if (runEnd !== start - 1) {
				const run = path.slice(runStart, runEnd);
				result = result === "" ? run : `${result}${sep}${run}`;
				runStart = start;
			}
			runEnd = index;
			removable++;
		}
		start = index + 1;
	}
	if (runStart !== -1) {
		const run = path.slice(runStart, runEnd);
		result = result === "" ? run : `${result}${sep}${run}`;
	}
	return result;
};

/**
 * Returns the current directory as a POSIX path, as Node.js does: on Windows without the drive.
 * @returns {string} current directory
 */
const posixCwd = () => {
	if (!HAS_NODE_API) return "/";
	const cwd = process.cwd();
	if (!IS_WINDOWS) return cwd;
	const slashed = cwd.replace(WINDOWS_PATH_SEPARATOR_REGEXP, "/");
	return slashed.slice(slashed.indexOf("/"));
};

/**
 * Returns the current directory for Windows paths.
 * @returns {string} current directory
 */
const win32Cwd = () => (HAS_NODE_API ? process.cwd() : "/");

// #region posix

/**
 * Normalizes a path as `path.posix.normalize()` does.
 * @param {string} path path to normalize
 * @returns {string} normalized path
 */
const posixNormalize = (path) => {
	validateString(path, "path");
	if (path === "") return ".";
	return DENORMALIZED_REGEXP.test(path) ? normalizePosixPath(path) : path;
};

/**
 * Normalizes a non-empty path that has a `//`, `.` or `..` segment.
 * @param {string} path path to normalize
 * @returns {string} normalized path
 */
const normalizePosixPath = (path) => {
	const isAbsolute = path.charCodeAt(0) === SLASH;
	const trailingSeparator = path.charCodeAt(path.length - 1) === SLASH;
	const normalized = normalizeSegments(path, !isAbsolute, SLASH);
	if (normalized === "") {
		if (isAbsolute) return "/";
		return trailingSeparator ? "./" : ".";
	}
	const withTrailing = trailingSeparator ? `${normalized}/` : normalized;
	return isAbsolute ? `/${withTrailing}` : withTrailing;
};

/**
 * Resolves paths right to left into an absolute path as `path.posix.resolve()` does.
 * @param {...string} paths paths to resolve
 * @returns {string} absolute path
 */
const posixResolve = (...paths) => {
	let resolved = "";
	let absolute = false;
	// normalized parts join into a normalized path when no `/` ends the last one
	let clean = true;
	for (let index = paths.length - 1; index >= -1 && !absolute; index--) {
		let path;
		if (index >= 0) {
			path = paths[index];
			validatePathsEntry(path, index);
		} else {
			path = posixCwd();
		}
		if (path === "") continue;
		const endsWithSlash = path.charCodeAt(path.length - 1) === SLASH;
		if (resolved === "") {
			resolved = path;
			if (endsWithSlash) clean = false;
		} else {
			resolved = endsWithSlash ? `${path}${resolved}` : `${path}/${resolved}`;
		}
		if (clean && DENORMALIZED_REGEXP.test(path)) clean = false;
		absolute = path.charCodeAt(0) === SLASH;
	}
	if (clean && absolute) return resolved;
	const normalized = normalizeSegments(resolved, !absolute, SLASH);
	if (absolute) return `/${normalized}`;
	return normalized === "" ? "." : normalized;
};

/**
 * Tells whether a path is absolute as `path.posix.isAbsolute()` does.
 * @param {string} path path to check
 * @returns {boolean} true when the path starts with `/`
 */
const posixIsAbsolute = (path) => {
	validateString(path, "path");
	return path.charCodeAt(0) === SLASH;
};

/**
 * Joins paths and normalizes the result as `path.posix.join()` does.
 * @param {...string} paths paths to join
 * @returns {string} joined path
 */
const posixJoin = (...paths) => {
	let joined = "";
	// normalized parts that meet without a `//` join into a normalized path
	let normalized = true;
	let previousEndsWithSlash = false;
	for (let index = 0; index < paths.length; index++) {
		const path = paths[index];
		validateString(path, "path");
		if (path === "") continue;
		if (joined === "") {
			joined = path;
		} else {
			joined = `${joined}/${path}`;
			if (previousEndsWithSlash || path.charCodeAt(0) === SLASH) {
				normalized = false;
			}
		}
		if (normalized && DENORMALIZED_REGEXP.test(path)) normalized = false;
		previousEndsWithSlash = path.charCodeAt(path.length - 1) === SLASH;
	}
	if (joined === "") return ".";
	return normalized ? joined : normalizePosixPath(joined);
};

/**
 * Returns the relative path from `from` to `to` as `path.posix.relative()` does.
 * @param {string} from path to start from
 * @param {string} to path to reach
 * @returns {string} relative path, empty when both resolve to the same path
 */
const posixRelative = (from, to) => {
	validateString(from, "from");
	validateString(to, "to");
	if (from === to) return "";
	const fromPath = posixResolve(from);
	const toPath = posixResolve(to);
	if (fromPath === toPath) return "";
	// both start with `/` and have no trailing one, so find the last common separator
	const length = Math.min(fromPath.length, toPath.length);
	let index = 0;
	let common = 0;
	for (; index < length; index++) {
		const code = fromPath.charCodeAt(index);
		if (code !== toPath.charCodeAt(index)) break;
		if (code === SLASH) common = index;
	}
	if (
		index === length &&
		(toPath.charCodeAt(index) === SLASH || fromPath.charCodeAt(index) === SLASH)
	) {
		common = index;
	}
	const fromRest = fromPath.slice(common + 1);
	const toRest = toPath.slice(common + 1);
	let result = "";
	if (fromRest !== "") {
		result = "..";
		for (
			let i = fromRest.indexOf("/");
			i !== -1;
			i = fromRest.indexOf("/", i + 1)
		) {
			result += "/..";
		}
	}
	if (toRest === "") return result;
	return result === "" ? toRest : `${result}/${toRest}`;
};

/**
 * Returns the end of the last segment, past any trailing separators.
 * @param {string} path path to read
 * @param {number} start first index that may hold the segment
 * @param {boolean} windows whether `\` also separates segments
 * @returns {number} index after the last non-separator character, `start` when there is none
 */
const lastSegmentEnd = (path, start, windows) => {
	let end = path.length;
	while (end > start) {
		const code = path.charCodeAt(end - 1);
		if (code !== SLASH && !(windows && code === BACKSLASH)) break;
		end--;
	}
	return end;
};

/**
 * Returns the start of the segment that ends at `end`.
 * @param {string} path path to read
 * @param {number} start first index that may hold the segment
 * @param {number} end end of the segment
 * @param {boolean} windows whether `\` also separates segments
 * @returns {number} index of the first character of the segment
 */
const segmentStart = (path, start, end, windows) => {
	let index = end;
	while (index > start) {
		const code = path.charCodeAt(index - 1);
		if (code === SLASH || (windows && code === BACKSLASH)) break;
		index--;
	}
	return index;
};

/**
 * Returns the directory of a path as `path.posix.dirname()` does.
 * @param {string} path path to read
 * @returns {string} directory
 */
const posixDirname = (path) => {
	validateString(path, "path");
	if (path === "") return ".";
	const hasRoot = path.charCodeAt(0) === SLASH;
	const end = lastSegmentEnd(path, 0, false);
	const separator = end === 0 ? -1 : path.lastIndexOf("/", end - 1);
	if (separator <= 0) return hasRoot ? "/" : ".";
	// like Node.js, `//a` keeps both leading separators and `a//b` keeps one of the two
	if (separator === 1 && hasRoot) return "//";
	return path.slice(0, separator);
};

/**
 * Returns the last segment of a path without `suffix`, scanning from the end as Node.js does.
 * With a suffix, a path of only separators is kept as it is.
 * @param {string} path path to read
 * @param {string | undefined} suffix suffix to remove, such as an extension
 * @param {number} start first index that may hold the segment
 * @param {boolean} windows whether `\` also separates segments
 * @returns {string} last segment
 */
const basenameFrom = (path, suffix, start, windows) => {
	if (suffix === undefined || suffix === "" || suffix.length > path.length) {
		const end = lastSegmentEnd(path, start, windows);
		return path.slice(segmentStart(path, start, end, windows), end);
	}
	if (suffix === path) return "";
	let first = start;
	let end = -1;
	let suffixIndex = suffix.length - 1;
	let segmentEnd = -1;
	for (let index = path.length - 1; index >= start; index--) {
		const code = path.charCodeAt(index);
		if (code === SLASH || (windows && code === BACKSLASH)) {
			if (segmentEnd !== -1) {
				first = index + 1;
				break;
			}
			continue;
		}
		if (segmentEnd === -1) segmentEnd = index + 1;
		if (suffixIndex >= 0) {
			if (code === suffix.charCodeAt(suffixIndex)) {
				if (--suffixIndex === -1) end = index;
			} else {
				suffixIndex = -1;
				end = segmentEnd;
			}
		}
	}
	if (first === end) end = segmentEnd;
	else if (end === -1) end = path.length;
	return path.slice(first, end);
};

/**
 * Returns the last segment of a path as `path.posix.basename()` does.
 * @param {string} path path to read
 * @param {string=} suffix suffix to remove, such as an extension
 * @returns {string} last segment
 */
const posixBasename = (path, suffix) => {
	if (suffix !== undefined) validateString(suffix, "suffix");
	validateString(path, "path");
	return basenameFrom(path, suffix, 0, false);
};

/**
 * Returns the extension of the last segment, as Node.js does.
 * @param {string} path path to read
 * @param {number} start first index that may hold the segment
 * @param {boolean} windows whether `\` also separates segments
 * @returns {string} extension with its dot, or an empty string
 */
const extnameFrom = (path, start, windows) => {
	const end = lastSegmentEnd(path, start, windows);
	let dot = -1;
	let first = end;
	while (first > start) {
		const code = path.charCodeAt(first - 1);
		if (code === SLASH || (windows && code === BACKSLASH)) break;
		if (code === DOT && dot === -1) dot = first - 1;
		first--;
	}
	// no dot, or a leading one as in `.d`, or the segment `..`
	if (
		dot <= first ||
		(dot === first + 1 && end === first + 2 && path.charCodeAt(first) === DOT)
	) {
		return "";
	}
	return path.slice(dot, end);
};

/**
 * Returns the extension of a path as `path.posix.extname()` does.
 * @param {string} path path to read
 * @returns {string} extension with its dot, or an empty string
 */
const posixExtname = (path) => {
	validateString(path, "path");
	return extnameFrom(path, 0, false);
};

// #endregion

// #region win32

/**
 * Tells whether a path starts with a drive such as `C:`.
 * @param {string} path path to read
 * @returns {boolean} true when the path starts with a letter and `:`
 */
const hasDrive = (path) =>
	path.length >= 2 &&
	path.charCodeAt(1) === COLON &&
	isDriveLetter(path.charCodeAt(0));

/**
 * Finds a UNC root such as `\\server\share`, as Node.js does.
 * @param {string} path path starting with two separators
 * @returns {{ server: string, shareStart: number, shareEnd: number } | undefined} the root, or `undefined`
 */
const matchUncRoot = (path) => {
	const length = path.length;
	let index = 2;
	while (index < length && !isWin32Separator(path.charCodeAt(index))) index++;
	if (index === length || index === 2) return undefined;
	const server = path.slice(2, index);
	const separatorsStart = index;
	while (index < length && isWin32Separator(path.charCodeAt(index))) index++;
	if (index === length || index === separatorsStart) return undefined;
	const shareStart = index;
	while (index < length && !isWin32Separator(path.charCodeAt(index))) index++;
	return { server, shareStart, shareEnd: index };
};

/**
 * Finds the end of a UNC root such as `\\server\share` without reading its parts.
 * @param {string} path path starting with two separators
 * @returns {number} index after the share name, or -1 without a UNC root
 */
const uncShareEnd = (path) => {
	const length = path.length;
	let index = 2;
	while (index < length && !isWin32Separator(path.charCodeAt(index))) index++;
	if (index === length || index === 2) return -1;
	const separatorsStart = index;
	while (index < length && isWin32Separator(path.charCodeAt(index))) index++;
	if (index === length || index === separatorsStart) return -1;
	while (index < length && !isWin32Separator(path.charCodeAt(index))) index++;
	return index;
};

/**
 * Normalizes a path as `path.win32.normalize()` of Node.js 22 does.
 * @param {string} path path to normalize
 * @returns {string} normalized path
 */
const win32Normalize = (path) => {
	validateString(path, "path");
	const length = path.length;
	if (length === 0) return ".";
	if (
		path.charCodeAt(1) === COLON &&
		path.charCodeAt(2) === BACKSLASH &&
		isDriveLetter(path.charCodeAt(0)) &&
		!path.includes(":", 2) &&
		!WIN32_DENORMALIZED_REGEXP.test(path)
	) {
		return path;
	}
	const code = path.charCodeAt(0);
	if (length === 1) return code === SLASH ? "\\" : path;
	let rootEnd = 0;
	/** @type {string | undefined} */
	let device;
	let isAbsolute = false;
	if (isWin32Separator(code)) {
		isAbsolute = true;
		if (isWin32Separator(path.charCodeAt(1))) {
			const unc = matchUncRoot(path);
			if (unc !== undefined) {
				const { server, shareStart, shareEnd } = unc;
				if (server === "." || server === "?") {
					// a device root such as `\\.\PHYSICALDRIVE0`
					device = `\\\\${server}`;
					rootEnd = 4;
					const colonIndex = path.indexOf(":");
					const possibleDevice = path.slice(4, colonIndex + 1);
					if (
						isWindowsReservedName(possibleDevice, possibleDevice.length - 1)
					) {
						device = `\\\\?\\${possibleDevice}`;
						rootEnd = 4 + possibleDevice.length;
					}
				} else if (shareEnd === length) {
					return `\\\\${server}\\${path.slice(shareStart)}\\`;
				} else {
					device = `\\\\${server}\\${path.slice(shareStart, shareEnd)}`;
					rootEnd = shareEnd;
				}
			}
		} else {
			rootEnd = 1;
		}
	} else {
		const colonIndex = path.indexOf(":");
		if (colonIndex > 0) {
			if (colonIndex === 1 && isDriveLetter(code)) {
				device = path.slice(0, 2);
				rootEnd = 2;
				if (length > 2 && isWin32Separator(path.charCodeAt(2))) {
					isAbsolute = true;
					rootEnd = 3;
				}
			} else if (isWindowsReservedName(path, colonIndex)) {
				device = path.slice(0, colonIndex + 1);
				rootEnd = colonIndex + 1;
			}
		}
	}
	let tail =
		rootEnd < length
			? normalizeSegments(
					toBackslashes(path.slice(rootEnd)),
					!isAbsolute,
					BACKSLASH
				)
			: "";
	if (tail.length === 0 && !isAbsolute) tail = ".";
	if (tail.length > 0 && isWin32Separator(path.charCodeAt(length - 1))) {
		tail += "\\";
	}
	if (!isAbsolute && device === undefined && path.includes(":")) {
		// WHY: a relative tail such as `C:` would read as a drive (CVE-2024-36139),
		// so Node.js 22 prefixes `.\` to it and to any tail with a `:` that ends a
		// segment; we match it so the same input gives the same path everywhere.
		if (hasDrive(tail)) return `.\\${tail}`;
		let index = path.indexOf(":");
		do {
			if (
				index === length - 1 ||
				isWin32Separator(path.charCodeAt(index + 1))
			) {
				return `.\\${tail}`;
			}
		} while ((index = path.indexOf(":", index + 1)) !== -1);
	}
	if (isWindowsReservedName(path, path.indexOf(":"))) {
		return `.\\${device === undefined ? "" : device}${tail}`;
	}
	if (device === undefined) return isAbsolute ? `\\${tail}` : tail;
	return isAbsolute ? `${device}\\${tail}` : `${device}${tail}`;
};

/**
 * Resolves paths as `path.win32.resolve()` does when the last drive-absolute one and those after it are normalized.
 * @param {string[]} paths paths to resolve
 * @returns {string | undefined} absolute path, or `undefined` when a path needs the full algorithm
 */
const resolveNormalizedWin32Paths = (paths) => {
	let resolved = "";
	for (let index = paths.length - 1; index >= 0; index--) {
		const path = paths[index];
		validatePathsEntry(path, index);
		if (path === "") continue;
		const absolute =
			path.charCodeAt(1) === COLON &&
			path.charCodeAt(2) === BACKSLASH &&
			isDriveLetter(path.charCodeAt(0));
		if (
			path.includes(":", absolute ? 2 : 0) ||
			(!absolute && path.charCodeAt(0) === BACKSLASH) ||
			WIN32_DENORMALIZED_REGEXP.test(path)
		) {
			return undefined;
		}
		const root = absolute && path.length === 3;
		if (!root && path.charCodeAt(path.length - 1) === BACKSLASH) {
			return undefined;
		}
		if (resolved === "") resolved = path;
		else resolved = root ? `${path}${resolved}` : `${path}\\${resolved}`;
		if (absolute) return resolved;
	}
	return undefined;
};

/**
 * Resolves paths right to left into an absolute path as `path.win32.resolve()` does.
 * A drive-relative path such as `D:a` resolves from that drive's directory in the `=D:` environment variable.
 * @param {...string} paths paths to resolve
 * @returns {string} absolute path
 */
const win32Resolve = (...paths) => {
	const normalized = resolveNormalizedWin32Paths(paths);
	if (normalized !== undefined) return normalized;
	let resolvedDevice = "";
	let resolvedTail = "";
	let resolvedAbsolute = false;
	for (let index = paths.length - 1; index >= -1; index--) {
		let path;
		if (index >= 0) {
			path = paths[index];
			validatePathsEntry(path, index);
			if (path.length === 0) continue;
		} else if (resolvedDevice.length === 0) {
			path = win32Cwd();
			if (
				(paths.length === 0 ||
					(paths.length === 1 && (paths[0] === "" || paths[0] === "."))) &&
				isWin32Separator(path.charCodeAt(0))
			) {
				return toBackslashes(path);
			}
		} else {
			path = getEnv()[`=${resolvedDevice}`] || win32Cwd();
			if (
				path.slice(0, 2).toLowerCase() !== resolvedDevice.toLowerCase() &&
				path.charCodeAt(2) === BACKSLASH
			) {
				path = `${resolvedDevice}\\`;
			}
		}
		const length = path.length;
		let rootEnd = 0;
		let device = "";
		let isAbsolute = false;
		const code = path.charCodeAt(0);
		if (length === 1) {
			if (isWin32Separator(code)) {
				rootEnd = 1;
				isAbsolute = true;
			}
		} else if (isWin32Separator(code)) {
			isAbsolute = true;
			if (isWin32Separator(path.charCodeAt(1))) {
				const unc = matchUncRoot(path);
				if (unc !== undefined) {
					const { server, shareStart, shareEnd } = unc;
					if (server !== "." && server !== "?") {
						device = `\\\\${server}\\${path.slice(shareStart, shareEnd)}`;
						rootEnd = shareEnd;
					} else {
						device = `\\\\${server}`;
						rootEnd = 4;
					}
				}
			} else {
				rootEnd = 1;
			}
		} else if (isDriveLetter(code) && path.charCodeAt(1) === COLON) {
			device = path.slice(0, 2);
			rootEnd = 2;
			if (length > 2 && isWin32Separator(path.charCodeAt(2))) {
				isAbsolute = true;
				rootEnd = 3;
			}
		}
		if (device.length > 0) {
			if (resolvedDevice.length > 0) {
				// a path on another device doesn't apply
				if (device.toLowerCase() !== resolvedDevice.toLowerCase()) continue;
			} else {
				resolvedDevice = device;
			}
		}
		if (resolvedAbsolute) {
			if (resolvedDevice.length > 0) break;
		} else {
			resolvedTail = `${path.slice(rootEnd)}\\${resolvedTail}`;
			resolvedAbsolute = isAbsolute;
			if (isAbsolute && resolvedDevice.length > 0) break;
		}
	}
	resolvedTail = normalizeSegments(
		toBackslashes(resolvedTail),
		!resolvedAbsolute,
		BACKSLASH
	);
	return resolvedAbsolute
		? `${resolvedDevice}\\${resolvedTail}`
		: `${resolvedDevice}${resolvedTail}` || ".";
};

/**
 * Tells whether a path is absolute as `path.win32.isAbsolute()` does.
 * @param {string} path path to check
 * @returns {boolean} true for a rooted, UNC or drive-absolute path
 */
const win32IsAbsolute = (path) => {
	validateString(path, "path");
	// past the end `charCodeAt()` gives `NaN`, which matches no character
	const code = path.charCodeAt(0);
	return (
		isWin32Separator(code) ||
		(path.charCodeAt(1) === COLON &&
			isWin32Separator(path.charCodeAt(2)) &&
			isDriveLetter(code))
	);
};

/**
 * Joins paths as `path.win32.join()` does when each one is normalized and only the first, drive-absolute one has a root.
 * @param {string[]} paths paths to join
 * @returns {string | undefined} joined path, or `undefined` when a path needs the full algorithm
 */
const joinNormalizedWin32Paths = (paths) => {
	let joined = "";
	let previousEndsWithSeparator = false;
	for (let index = 0; index < paths.length; index++) {
		const path = paths[index];
		validateString(path, "path");
		if (path === "") continue;
		const absolute =
			joined === "" &&
			path.charCodeAt(1) === COLON &&
			path.charCodeAt(2) === BACKSLASH &&
			isDriveLetter(path.charCodeAt(0));
		if (
			(joined === "" && !absolute) ||
			previousEndsWithSeparator ||
			path.includes(":", absolute ? 2 : 0) ||
			path.charCodeAt(0) === BACKSLASH ||
			WIN32_DENORMALIZED_REGEXP.test(path)
		) {
			return undefined;
		}
		joined = joined === "" ? path : `${joined}\\${path}`;
		previousEndsWithSeparator = path.charCodeAt(path.length - 1) === BACKSLASH;
	}
	return joined === "" ? undefined : joined;
};

/**
 * Joins paths and normalizes the result as `path.win32.join()` of Node.js 22 does.
 * Leading separators collapse to one unless the first path starts as a UNC path, `\\server`.
 * @param {...string} paths paths to join
 * @returns {string} joined path
 */
const win32Join = (...paths) => {
	const normalized = joinNormalizedWin32Paths(paths);
	if (normalized !== undefined) return normalized;
	let joined = "";
	let firstPart = "";
	for (let index = 0; index < paths.length; index++) {
		const path = paths[index];
		validateString(path, "path");
		if (path.length === 0) continue;
		if (joined === "") {
			joined = path;
			firstPart = path;
		} else {
			joined = `${joined}\\${path}`;
		}
	}
	if (joined === "") return ".";
	let needsReplace = true;
	let slashCount = 0;
	if (isWin32Separator(firstPart.charCodeAt(0))) {
		++slashCount;
		if (firstPart.length > 1 && isWin32Separator(firstPart.charCodeAt(1))) {
			++slashCount;
			if (firstPart.length > 2) {
				if (isWin32Separator(firstPart.charCodeAt(2))) ++slashCount;
				else needsReplace = false;
			}
		}
	}
	if (needsReplace) {
		while (
			slashCount < joined.length &&
			isWin32Separator(joined.charCodeAt(slashCount))
		) {
			slashCount++;
		}
		if (slashCount >= 2) joined = `\\${joined.slice(slashCount)}`;
	}
	// like Node.js, a segment holding a reserved name such as `CON:` skips normalizing
	if (joined.includes(":")) {
		const backslashed = toBackslashes(joined);
		for (const part of joined.split("\\")) {
			const colonIndex = part.indexOf(":");
			if (colonIndex !== -1 && isWindowsReservedName(part, colonIndex)) {
				return backslashed;
			}
		}
	}
	return win32Normalize(joined);
};

/**
 * Returns the relative path from `from` to `to` as `path.win32.relative()` does, ignoring case.
 * @param {string} from path to start from
 * @param {string} to path to reach
 * @returns {string} relative path, `to` resolved when the two share no root
 */
const win32Relative = (from, to) => {
	validateString(from, "from");
	validateString(to, "to");
	if (from === to) return "";
	const fromOrig = win32Resolve(from);
	const toOrig = win32Resolve(to);
	if (fromOrig === toOrig) return "";
	const fromLower = fromOrig.toLowerCase();
	const toLower = toOrig.toLowerCase();
	if (fromLower === toLower) return "";
	if (
		fromOrig.length !== fromLower.length ||
		toOrig.length !== toLower.length
	) {
		// lowercasing changed a length, so compare segment by segment
		const fromSplit = fromOrig.split("\\");
		const toSplit = toOrig.split("\\");
		if (fromSplit[fromSplit.length - 1] === "") fromSplit.pop();
		if (toSplit[toSplit.length - 1] === "") toSplit.pop();
		const length = Math.min(fromSplit.length, toSplit.length);
		let i = 0;
		for (; i < length; i++) {
			if (fromSplit[i].toLowerCase() !== toSplit[i].toLowerCase()) break;
		}
		if (i === 0) return toOrig;
		if (i === length) {
			if (toSplit.length > length) return toSplit.slice(i).join("\\");
			if (fromSplit.length > length) {
				return `${"..\\".repeat(fromSplit.length - 1 - i)}..`;
			}
			return "";
		}
		return `${"..\\".repeat(fromSplit.length - i)}${toSplit
			.slice(i)
			.join("\\")}`;
	}
	let fromStart = 0;
	while (
		fromStart < fromLower.length &&
		fromLower.charCodeAt(fromStart) === BACKSLASH
	) {
		fromStart++;
	}
	let fromEnd = fromLower.length;
	while (
		fromEnd - 1 > fromStart &&
		fromLower.charCodeAt(fromEnd - 1) === BACKSLASH
	) {
		fromEnd--;
	}
	const fromLength = fromEnd - fromStart;
	let toStart = 0;
	while (
		toStart < toLower.length &&
		toLower.charCodeAt(toStart) === BACKSLASH
	) {
		toStart++;
	}
	let toEnd = toLower.length;
	while (toEnd - 1 > toStart && toLower.charCodeAt(toEnd - 1) === BACKSLASH) {
		toEnd--;
	}
	const toLength = toEnd - toStart;
	const length = Math.min(fromLength, toLength);
	let lastCommonSeparator = -1;
	let i = 0;
	for (; i < length; i++) {
		const code = fromLower.charCodeAt(fromStart + i);
		if (code !== toLower.charCodeAt(toStart + i)) break;
		if (code === BACKSLASH) lastCommonSeparator = i;
	}
	if (i !== length) {
		if (lastCommonSeparator === -1) return toOrig;
	} else {
		if (toLength > length) {
			if (toLower.charCodeAt(toStart + i) === BACKSLASH) {
				return toOrig.slice(toStart + i + 1);
			}
			// `from` is a device root such as `C:\`
			if (i === 2) return toOrig.slice(toStart + i);
		}
		if (fromLength > length) {
			if (fromLower.charCodeAt(fromStart + i) === BACKSLASH) {
				lastCommonSeparator = i;
			} else if (i === 2) {
				lastCommonSeparator = 3;
			}
		}
		if (lastCommonSeparator === -1) lastCommonSeparator = 0;
	}
	let out = "";
	for (i = fromStart + lastCommonSeparator + 1; i <= fromEnd; ++i) {
		if (i === fromEnd || fromLower.charCodeAt(i) === BACKSLASH) {
			out += out.length === 0 ? ".." : "\\..";
		}
	}
	toStart += lastCommonSeparator;
	if (out.length > 0) return `${out}${toOrig.slice(toStart, toEnd)}`;
	if (toOrig.charCodeAt(toStart) === BACKSLASH) ++toStart;
	return toOrig.slice(toStart, toEnd);
};

/**
 * Returns the directory of a path as `path.win32.dirname()` does.
 * @param {string} path path to read
 * @returns {string} directory
 */
const win32Dirname = (path) => {
	validateString(path, "path");
	const length = path.length;
	if (length === 0) return ".";
	const code = path.charCodeAt(0);
	if (length === 1) return isWin32Separator(code) ? path : ".";
	let rootEnd = -1;
	let offset = 0;
	if (isWin32Separator(code)) {
		rootEnd = offset = 1;
		if (isWin32Separator(path.charCodeAt(1))) {
			const shareEnd = uncShareEnd(path);
			if (shareEnd === length) return path;
			if (shareEnd !== -1) rootEnd = offset = shareEnd + 1;
		}
	} else if (path.charCodeAt(1) === COLON && isDriveLetter(code)) {
		rootEnd = offset =
			length > 2 && isWin32Separator(path.charCodeAt(2)) ? 3 : 2;
	}
	// one backward scan: trailing separators, then the last segment
	let inSegment = false;
	for (let index = length - 1; index >= offset; index--) {
		if (isWin32Separator(path.charCodeAt(index))) {
			if (inSegment) return path.slice(0, index);
		} else {
			inSegment = true;
		}
	}
	return rootEnd === -1 ? "." : path.slice(0, rootEnd);
};

/**
 * Returns the last segment of a path as `path.win32.basename()` does.
 * @param {string} path path to read
 * @param {string=} suffix suffix to remove, such as an extension
 * @returns {string} last segment
 */
const win32Basename = (path, suffix) => {
	if (suffix !== undefined) validateString(suffix, "suffix");
	validateString(path, "path");
	return basenameFrom(path, suffix, hasDrive(path) ? 2 : 0, true);
};

/**
 * Returns the extension of a path as `path.win32.extname()` does.
 * @param {string} path path to read
 * @returns {string} extension with its dot, or an empty string
 */
const win32Extname = (path) => {
	validateString(path, "path");
	return extnameFrom(path, hasDrive(path) ? 2 : 0, true);
};

// #endregion

/** @type {PathApi} */
const posix = /** @type {PathApi} */ ({
	basename: posixBasename,
	delimiter: ":",
	dirname: posixDirname,
	extname: posixExtname,
	isAbsolute: posixIsAbsolute,
	join: posixJoin,
	normalize: posixNormalize,
	relative: posixRelative,
	resolve: posixResolve,
	sep: "/"
});

/** @type {PathApi} */
const win32 = /** @type {PathApi} */ ({
	basename: win32Basename,
	delimiter: ";",
	dirname: win32Dirname,
	extname: win32Extname,
	isAbsolute: win32IsAbsolute,
	join: win32Join,
	normalize: win32Normalize,
	relative: win32Relative,
	resolve: win32Resolve,
	sep: "\\"
});

posix.posix = win32.posix = posix;
posix.win32 = win32.win32 = win32;

/**
 * The `path` functions of the platform: Windows ones on Windows, else POSIX ones.
 * @type {PathApi}
 */
const path = IS_WINDOWS ? win32 : posix;

// a UNC host ends before these, as in `\\\\server?x\\share`
const HOST_END_REGEXP = /[/?#]/;
/**
 * Tells whether the URL parser trims a character at the edge of a host: a space or control character, but tab and line breaks.
 * @param {number} code character code, `NaN` past the end
 * @returns {boolean} true when the character is trimmed
 */
const isTrimmedByParser = (code) =>
	code <= 32 && code !== 9 && code !== 10 && code !== 13;

const ESCAPED_IN_PATH_REGEXP = /[%\\\n\r\t[\]^|~]/;
const ESCAPED_IN_PATH_GLOBAL_REGEXP = /[%\\\n\r\t[\]^|~]/g;

/**
 * Escapes what the `pathname` setter of `URL` keeps but a `file:` URL path must escape, as Node.js 22 does.
 * @param {string} pathname path with `/` separators
 * @returns {string} escaped path
 */
const escapePathname = (pathname) =>
	ESCAPED_IN_PATH_REGEXP.test(pathname)
		? pathname.replace(
				ESCAPED_IN_PATH_GLOBAL_REGEXP,
				(char) =>
					`%${char.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`
			)
		: pathname;

// what `encodeURI()` keeps but a `file:` URL path escapes
const KEPT_BY_ENCODE_URI_REGEXP = /[?#~]/;
const KEPT_BY_ENCODE_URI_GLOBAL_REGEXP = /[?#~]/g;
// WHY: outside these, the URL parser escapes a path as Node.js does and reads `\` as `/`.
// It trims a trailing space, drops tab and newlines, keeps `%[]^|` and differs on lone surrogates.
const ESCAPED_DIFFERENTLY_REGEXP = /[^ -~]|[%?#~[\]^|]| $/;

/**
 * Builds a `file:` URL from a host and a path with `/` separators, escaping the path as Node.js 22 does.
 * @param {string} hostname host, empty for a local path
 * @param {string} pathname path starting with `/`
 * @returns {URL} `file:` URL
 */
const createFileUrl = (hostname, pathname) => {
	/** @type {string} */
	let encoded;
	try {
		encoded = encodeURI(pathname);
	} catch (_err) {
		// a lone surrogate, which the `pathname` setter writes as U+FFFD
		const url = new URL(`file://${hostname}`);
		url.pathname = escapePathname(pathname);
		return url;
	}
	if (KEPT_BY_ENCODE_URI_REGEXP.test(encoded)) {
		encoded = encoded.replace(KEPT_BY_ENCODE_URI_GLOBAL_REGEXP, (char) =>
			char === "?" ? "%3F" : char === "#" ? "%23" : "%7E"
		);
	}
	return new URL(`file://${hostname}${encoded}`);
};

/**
 * Builds a `file:` URL from a host and a path with `\` or `/` separators, escaping the path as Node.js 22 does.
 * @param {string} hostname host, empty for a local path
 * @param {string} pathname absolute path
 * @returns {URL} `file:` URL
 */
const createFileUrlFromWindowsPath = (hostname, pathname) =>
	ESCAPED_DIFFERENTLY_REGEXP.test(pathname)
		? createFileUrl(
				hostname,
				pathname.replace(WINDOWS_PATH_SEPARATOR_REGEXP, "/")
			)
		: new URL(`file://${hostname}${pathname}`);

/**
 * Creates the error Node.js throws for a UNC path whose server isn't a valid URL host.
 * @param {string} path UNC path
 * @param {number} hostnameStart index of the server name
 * @param {number} hostnameEnd index after the server name
 * @returns {TypeError & { code: string, input: string, base: string }} the error
 */
const createInvalidUncUrlError = (path, hostnameStart, hostnameEnd) => {
	const error =
		/** @type {TypeError & { code: string, input: string, base: string }} */
		(createTypeError("ERR_INVALID_URL", "Invalid URL"));
	error.input = path.slice(hostnameEnd);
	error.base = path.slice(hostnameStart, hostnameEnd);
	return error;
};

/**
 * Converts a path to a `file:` URL as `url.pathToFileURL()` does, resolving a relative one.
 * @param {string} filePath path to convert
 * @param {FileUrlOptions=} options whether `filePath` is a Windows path
 * @returns {URL} `file:` URL
 */
const pathToFileURL = (filePath, options) => {
	validateString(filePath, "path");
	const windows =
		options !== undefined && options.windows !== undefined
			? options.windows
			: IS_WINDOWS;
	if (!windows) {
		let resolved = posixResolve(filePath);
		// like Node.js, compare with the separator of the platform
		if (
			filePath.charCodeAt(filePath.length - 1) === SLASH &&
			resolved.charCodeAt(resolved.length - 1) !==
				(IS_WINDOWS ? BACKSLASH : SLASH)
		) {
			resolved += "/";
		}
		return resolved.includes("\\")
			? createFileUrl("", resolved)
			: createFileUrlFromWindowsPath("", resolved);
	}
	const isUnc = filePath.startsWith("\\\\");
	let resolved = isUnc ? filePath : win32Resolve(filePath);
	if (isUnc || resolved.startsWith("\\\\")) {
		// `\\?\UNC\` starts an extended UNC path
		const prefixLength = resolved.startsWith("\\\\?\\UNC\\") ? 8 : 2;
		const hostnameEnd = resolved.indexOf("\\", prefixLength);
		if (hostnameEnd === -1 || hostnameEnd === 2) {
			throw createTypeError(
				"ERR_INVALID_ARG_VALUE",
				`The argument 'path' ${
					hostnameEnd === -1
						? "Missing UNC resource path"
						: "Empty UNC servername"
				}. Received ${inspectString(filePath)}`
			);
		}
		let hostname = resolved.slice(prefixLength, hostnameEnd);
		const hostEnd = hostname.search(HOST_END_REGEXP);
		if (hostEnd !== -1) hostname = hostname.slice(0, hostEnd);
		// a port, or what the parser would trim, isn't a valid UNC host for Node.js
		if (
			hostname.includes(":") ||
			isTrimmedByParser(hostname.charCodeAt(0)) ||
			isTrimmedByParser(hostname.charCodeAt(hostname.length - 1))
		) {
			throw createInvalidUncUrlError(resolved, prefixLength, hostnameEnd);
		}
		try {
			return createFileUrlFromWindowsPath(
				hostname,
				resolved.slice(hostnameEnd)
			);
		} catch (_err) {
			throw createInvalidUncUrlError(resolved, prefixLength, hostnameEnd);
		}
	}
	const last = filePath.charCodeAt(filePath.length - 1);
	// like Node.js, compare with the separator of the platform, not of Windows
	if (
		isWin32Separator(last) &&
		resolved.charCodeAt(resolved.length - 1) !==
			(IS_WINDOWS ? BACKSLASH : SLASH)
	) {
		resolved += "\\";
	}
	return createFileUrlFromWindowsPath(
		"",
		isWin32Separator(resolved.charCodeAt(0))
			? `/${resolved.slice(1)}`
			: `/${resolved}`
	);
};

const PUNYCODE_BASE = 36;
const PUNYCODE_T_MIN = 1;
const PUNYCODE_T_MAX = 26;

/**
 * Scales a punycode delta into the next bias, as RFC 3492 section 6.1 defines.
 * @param {number} delta delta to adapt
 * @param {number} pointCount code points decoded so far
 * @param {boolean} first whether this is the first delta
 * @returns {number} new bias
 */
const adaptPunycodeBias = (delta, pointCount, first) => {
	let scaled = first ? Math.floor(delta / 700) : delta >> 1;
	scaled += Math.floor(scaled / pointCount);
	let k = 0;
	while (scaled > ((PUNYCODE_BASE - PUNYCODE_T_MIN) * PUNYCODE_T_MAX) >> 1) {
		scaled = Math.floor(scaled / (PUNYCODE_BASE - PUNYCODE_T_MIN));
		k += PUNYCODE_BASE;
	}
	return (
		k +
		Math.floor(((PUNYCODE_BASE - PUNYCODE_T_MIN + 1) * scaled) / (scaled + 38))
	);
};

/**
 * Decodes the punycode of an `xn--` label, as RFC 3492 section 6.2 defines.
 * @param {string} encoded lowercase label without its `xn--` prefix, as the host parser returns it
 * @returns {string | undefined} decoded label, `undefined` when it isn't valid punycode
 */
const decodePunycode = (encoded) => {
	/** @type {number[]} */
	const output = [];
	const delimiter = encoded.lastIndexOf("-");
	// Encoding writes no delimiter after an empty ASCII part.
	if (delimiter === 0) return undefined;
	for (let index = 0; index < delimiter; index++) {
		output.push(encoded.charCodeAt(index));
	}
	let point = 128;
	let bias = 72;
	let i = 0;
	for (let index = delimiter + 1; index < encoded.length;) {
		const previous = i;
		let weight = 1;
		for (let k = PUNYCODE_BASE; ; k += PUNYCODE_BASE) {
			if (index >= encoded.length) return undefined;
			const code = encoded.charCodeAt(index++);
			const digit =
				code >= 48 && code <= 57
					? code - 22
					: code >= 97 && code <= 122
						? code - 97
						: PUNYCODE_BASE;
			if (digit >= PUNYCODE_BASE) return undefined;
			i += digit * weight;
			const threshold =
				k <= bias
					? PUNYCODE_T_MIN
					: k >= bias + PUNYCODE_T_MAX
						? PUNYCODE_T_MAX
						: k - bias;
			if (digit < threshold) break;
			weight *= PUNYCODE_BASE - threshold;
		}
		const count = output.length + 1;
		bias = adaptPunycodeBias(i - previous, count, previous === 0);
		point += Math.floor(i / count);
		if (point > 0x10ffff) return undefined;
		i %= count;
		output.splice(i++, 0, point);
	}
	return String.fromCodePoint(...output);
};

/**
 * Tells whether UTS #46 accepts a decoded label, by letting the URL parser encode it again.
 * An accepted label encodes to an `xn--` label that decodes back to the same text.
 * @param {string} label decoded label
 * @returns {boolean} true when the label is valid
 */
const isValidUnicodeLabel = (label) => {
	/** @type {string} */
	let hostname;
	try {
		hostname = new URL(`http://${label}/`).hostname;
	} catch (_err) {
		return false;
	}
	return (
		hostname.startsWith("xn--") &&
		!hostname.includes(".") &&
		decodePunycode(hostname.slice(4)) === label
	);
};

/**
 * Decodes the labels of a host to Unicode, as `url.domainToUnicode()` does: the host parser maps
 * the host first (lowercase, UTS #46, IPv4) and a host it refuses becomes empty.
 * @param {string} hostname host
 * @returns {string} host with its labels in Unicode
 */
const hostToUnicode = (hostname) => {
	// WHY: the setter keeps the old host when it refuses one, so two URLs that
	// start with different hosts tell a refused host from an accepted one
	const first = new URL("ws://a");
	const second = new URL("ws://b");
	first.hostname = hostname;
	second.hostname = hostname;
	const mapped = first.hostname;
	if (mapped !== second.hostname) return "";
	if (!mapped.includes("xn--")) return mapped;
	return mapped
		.split(".")
		.map((label) => {
			if (!label.startsWith("xn--")) return label;
			const decoded = decodePunycode(label.slice(4));
			// like Node.js 24, an invalid label stays as it is
			return decoded !== undefined && isValidUnicodeLabel(decoded)
				? decoded
				: label;
		})
		.join(".");
};

// WHY: the URL parser returns such an href unchanged, so its path is the text after
// `file://`; a space, `\`, `|`, `?`, `#` or a fourth `/` would be rewritten.
const PARSED_UNCHANGED_FILE_URL_REGEXP =
	/^file:\/\/\/(?!\/)[\w\-.~!$&'()*+,;=:@/%]*$/;
// `.` and `..` segments, which the URL parser removes
const DOT_SEGMENT_REGEXP = /\/\.\.?(?:\/|$)|%2e/i;

/**
 * Creates the error Node.js throws for a `file:` URL whose path names no file of this platform.
 * @param {string} message error message
 * @param {string} href the URL
 * @returns {TypeError & { code: string, input: string }} the error
 */
const createFileUrlPathError = (message, href) => {
	const error =
		/** @type {TypeError & { code: string, input: string }} */
		(createTypeError("ERR_INVALID_FILE_URL_PATH", message));
	error.input = href;
	return error;
};

/**
 * Tells whether a value is a URL as Node.js checks it, which also accepts the `URL` of another realm.
 * @param {{ href?: string, protocol?: string | null, auth?: string | null, path?: string | null }} value value to check, by the fields Node.js reads: a legacy `url.parse()` result has `auth` or `path`
 * @returns {value is URL} true for a URL
 */
const isUrl = (value) =>
	Boolean(
		value &&
		value.href &&
		value.protocol &&
		value.auth === undefined &&
		value.path === undefined
	);

/**
 * Converts a `file:` URL to a path as `url.fileURLToPath()` does.
 * @param {string | URL} fileUrl `file:` URL to convert
 * @param {FileUrlOptions=} options whether to return a Windows path
 * @returns {string} absolute path
 */
const fileURLToPath = (fileUrl, options) => {
	let hostname = "";
	/** @type {string} */
	let pathname;
	/** @type {string} */
	let href;
	if (
		typeof fileUrl === "string" &&
		PARSED_UNCHANGED_FILE_URL_REGEXP.test(fileUrl) &&
		!DOT_SEGMENT_REGEXP.test(fileUrl)
	) {
		pathname = fileUrl.slice(7);
		href = fileUrl;
	} else {
		const url = typeof fileUrl === "string" ? new URL(fileUrl) : fileUrl;
		if (!isUrl(url)) {
			throw createTypeError(
				"ERR_INVALID_ARG_TYPE",
				`The "path" argument must be of type string or an instance of URL. Received ${describeReceived(
					url
				)}`
			);
		}
		if (url.protocol !== "file:") {
			throw createTypeError(
				"ERR_INVALID_URL_SCHEME",
				"The URL must be of scheme file"
			);
		}
		// Chromium keeps a `localhost` host that the URL standard, as Node.js follows it, empties
		if (url.hostname !== "localhost") hostname = url.hostname;
		pathname = url.pathname;
		href = url.href;
	}
	const windows =
		options !== undefined && options.windows !== undefined
			? options.windows
			: IS_WINDOWS;
	if (!windows) {
		if (hostname !== "") {
			throw createTypeError(
				"ERR_INVALID_FILE_URL_HOST",
				`File URL host must be "localhost" or empty${
					HAS_NODE_API ? ` on ${process.platform}` : ""
				}`
			);
		}
		if (!pathname.includes("%")) return pathname;
		if (/%2f/i.test(pathname)) {
			throw createFileUrlPathError(
				"File URL path must not include encoded / characters",
				href
			);
		}
		return decodeURIComponent(pathname);
	}
	const escaped = pathname.includes("%");
	if (escaped && /%(?:2f|5c)/i.test(pathname)) {
		throw createFileUrlPathError(
			"File URL path must not include encoded \\ or / characters",
			href
		);
	}
	pathname = pathname.replace(SLASH_GLOBAL_REGEXP, "\\");
	if (escaped) pathname = decodeURIComponent(pathname);
	if (hostname !== "") return `\\\\${hostToUnicode(hostname)}${pathname}`;
	if (
		pathname.charCodeAt(2) !== COLON ||
		!isDriveLetter(pathname.charCodeAt(1))
	) {
		throw createFileUrlPathError("File URL path must be absolute", href);
	}
	return pathname.slice(1);
};

module.exports.fileURLToPath = fileURLToPath;
module.exports.path = path;
module.exports.pathToFileURL = pathToFileURL;
module.exports.posix = posix;
module.exports.win32 = win32;
