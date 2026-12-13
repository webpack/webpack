/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { PathApi, PathFunctions } from "./nodeApi.js" */

// Only `lib/util/nodeApi.js` loads this file, and only without the Node.js API: there is no
// current directory, so a relative path resolves against the root, as in a fresh browser tab

// a path without these is already normalized
const DENORMALIZED_REGEXP = /\/\/|(?:^|\/)\.\.?(?:\/|$)/;

/**
 * Normalizes the segments of a path: drops empty and `.` segments and applies `..`.
 * @param {string} path path to normalize
 * @param {boolean} allowAboveRoot keep a leading `..` that has nothing left to remove
 * @returns {string} segments joined with `/`, without a leading or trailing one
 */
const normalizeSegments = (path, allowAboveRoot) => {
	let result = "";
	// segments in `result` that a `..` can remove, every one but a leading `..`
	let removable = 0;
	// kept segments not yet in `result`: one run of `path`, copied in a single slice
	let runStart = -1;
	let runEnd = -1;
	let start = 0;
	for (let index = 0; index <= path.length; index++) {
		if (index < path.length && path.charCodeAt(index) !== 47) continue;
		const size = index - start;
		if (size === 0 || (size === 1 && path.charCodeAt(start) === 46)) {
			// empty or `.` segment
		} else if (
			size === 2 &&
			path.charCodeAt(start) === 46 &&
			path.charCodeAt(start + 1) === 46
		) {
			if (runStart !== -1) {
				const run = path.slice(runStart, runEnd);
				result = result === "" ? run : `${result}/${run}`;
				runStart = -1;
			}
			if (removable > 0) {
				const separator = result.lastIndexOf("/");
				result = separator === -1 ? "" : result.slice(0, separator);
				removable--;
			} else if (allowAboveRoot) {
				result = result === "" ? ".." : `${result}/..`;
			}
		} else {
			if (runStart === -1) {
				runStart = start;
			} else if (runEnd !== start - 1) {
				const run = path.slice(runStart, runEnd);
				result = result === "" ? run : `${result}/${run}`;
				runStart = start;
			}
			runEnd = index;
			removable++;
		}
		start = index + 1;
	}
	if (runStart !== -1) {
		const run = path.slice(runStart, runEnd);
		result = result === "" ? run : `${result}/${run}`;
	}
	return result;
};

/**
 * Normalizes a path as `path.posix.normalize()` does.
 * @param {string} path path to normalize
 * @returns {string} normalized path
 */
const normalize = (path) => {
	if (path === "") return ".";
	if (!DENORMALIZED_REGEXP.test(path)) return path;
	const isAbsolute = path.startsWith("/");
	const trailingSeparator = path.endsWith("/");
	const normalized = normalizeSegments(path, !isAbsolute);
	if (normalized === "") {
		if (isAbsolute) return "/";
		return trailingSeparator ? "./" : ".";
	}
	const withTrailing = trailingSeparator ? `${normalized}/` : normalized;
	return isAbsolute ? `/${withTrailing}` : withTrailing;
};

/**
 * Resolves paths right to left into an absolute path as `path.posix.resolve()` does, from `/`.
 * @param {...string} paths paths to resolve
 * @returns {string} absolute path
 */
const resolve = (...paths) => {
	let resolved = "";
	for (let index = paths.length - 1; index >= 0; index--) {
		const path = paths[index];
		if (path === "") continue;
		resolved = `${path}/${resolved}`;
		if (path.startsWith("/")) break;
	}
	return `/${normalizeSegments(resolved, false)}`;
};

/**
 * Tells whether a path is absolute as `path.posix.isAbsolute()` does.
 * @param {string} path path to check
 * @returns {boolean} true when the path starts with `/`
 */
const isAbsolute = (path) => path.startsWith("/");

/**
 * Joins paths and normalizes the result as `path.posix.join()` does.
 * @param {...string} paths paths to join
 * @returns {string} joined path
 */
const join = (...paths) => {
	let joined = "";
	for (let index = 0; index < paths.length; index++) {
		const path = paths[index];
		if (path !== "") joined = joined === "" ? path : `${joined}/${path}`;
	}
	return joined === "" ? "." : normalize(joined);
};

/**
 * Returns the relative path from `from` to `to` as `path.posix.relative()` does.
 * @param {string} from path to start from
 * @param {string} to path to reach
 * @returns {string} relative path, empty when both resolve to the same path
 */
const relative = (from, to) => {
	const fromPath = resolve(from);
	const toPath = resolve(to);
	if (fromPath === toPath) return "";
	// both start with `/` and have no trailing one, so find the last common separator
	const length = Math.min(fromPath.length, toPath.length);
	let index = 0;
	let common = 0;
	for (; index < length; index++) {
		const code = fromPath.charCodeAt(index);
		if (code !== toPath.charCodeAt(index)) break;
		if (code === 47) common = index;
	}
	if (
		index === length &&
		(toPath.charCodeAt(index) === 47 || fromPath.charCodeAt(index) === 47)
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
 * @returns {number} index after the last non-separator character, 0 when there is none
 */
const lastSegmentEnd = (path) => {
	let end = path.length;
	while (end > 0 && path.charCodeAt(end - 1) === 47) end--;
	return end;
};

/**
 * Returns the directory of a path as `path.posix.dirname()` does.
 * @param {string} path path to read
 * @returns {string} directory
 */
const dirname = (path) => {
	if (path === "") return ".";
	const hasRoot = path.startsWith("/");
	const end = lastSegmentEnd(path);
	const separator = end === 0 ? -1 : path.lastIndexOf("/", end - 1);
	if (separator <= 0) return hasRoot ? "/" : ".";
	// like Node.js, `//a` keeps both leading separators and `a//b` keeps one of the two
	if (separator === 1 && hasRoot) return "//";
	return path.slice(0, separator);
};

/**
 * Returns the last segment of a path as `path.posix.basename()` does, without `suffix`.
 * With a suffix it scans from the end as Node.js does, which keeps a path of only separators.
 * @param {string} path path to read
 * @param {string=} suffix suffix to remove, such as an extension
 * @returns {string} last segment
 */
const basename = (path, suffix) => {
	if (suffix === undefined || suffix === "" || suffix.length > path.length) {
		const end = lastSegmentEnd(path);
		return path.slice(path.lastIndexOf("/", end - 1) + 1, end);
	}
	if (suffix === path) return "";
	let start = 0;
	let end = -1;
	let suffixIndex = suffix.length - 1;
	let segmentEnd = -1;
	for (let index = path.length - 1; index >= 0; index--) {
		const code = path.charCodeAt(index);
		if (code === 47) {
			if (segmentEnd !== -1) {
				start = index + 1;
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
	if (start === end) end = segmentEnd;
	else if (end === -1) end = path.length;
	return path.slice(start, end);
};

/**
 * Returns the extension of a path as `path.posix.extname()` does.
 * @param {string} path path to read
 * @returns {string} extension with its dot, or an empty string
 */
const extname = (path) => {
	const end = lastSegmentEnd(path);
	const start = path.lastIndexOf("/", end - 1) + 1;
	const dot = path.lastIndexOf(".", end - 1);
	// no dot, or a leading one as in `.d`, or the segment `..`
	if (
		dot <= start ||
		(dot === start + 1 && end === start + 2 && path.charCodeAt(start) === 46)
	) {
		return "";
	}
	return path.slice(dot, end);
};

/**
 * Refuses a Windows path, which only the Node.js API can handle.
 * @returns {never} never returns
 */
const refuseWin32 = () => {
	throw new Error("Windows paths need the Node.js API");
};

/** @type {PathFunctions} */
const posix = {
	basename,
	delimiter: ":",
	dirname,
	extname,
	isAbsolute,
	join,
	normalize,
	relative,
	resolve,
	sep: "/"
};

/** @type {PathApi} */
const path = {
	...posix,
	posix,
	win32: { relative: refuseWin32 }
};

const ESCAPED_IN_PATH_REGEXP = /[%\\\n\r\t[\]^|~]/;
const ESCAPED_IN_PATH_GLOBAL_REGEXP = /[%\\\n\r\t[\]^|~]/g;

/**
 * Converts an absolute or relative POSIX path to a `file:` URL as `url.pathToFileURL()` does.
 * @param {string} filePath path to convert
 * @returns {URL} `file:` URL
 */
const pathToFileURL = (filePath) => {
	let resolved = resolve(filePath);
	if (filePath.endsWith("/") && !resolved.endsWith("/")) resolved += "/";
	const url = new URL("file://");
	// the pathname setter escapes the rest, `?` and `#` included; Node.js 22+ escapes these too
	url.pathname = ESCAPED_IN_PATH_REGEXP.test(resolved)
		? resolved.replace(
				ESCAPED_IN_PATH_GLOBAL_REGEXP,
				(char) =>
					`%${char.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`
			)
		: resolved;
	return url;
};

/**
 * Converts a `file:` URL to a POSIX path as `url.fileURLToPath()` does.
 * @param {string | URL} fileUrl `file:` URL to convert
 * @returns {string} absolute path
 */
const fileURLToPath = (fileUrl) => {
	const url = typeof fileUrl === "string" ? new URL(fileUrl) : fileUrl;
	if (url.protocol !== "file:") {
		throw new TypeError("The URL must be of scheme file");
	}
	// Chromium keeps a `localhost` host that the URL standard, as Node.js follows it, empties
	if (url.hostname !== "" && url.hostname !== "localhost") {
		throw new TypeError('File URL host must be "localhost" or empty');
	}
	const pathname = url.pathname;
	if (!pathname.includes("%")) return pathname;
	if (/%2f/i.test(pathname)) {
		throw new TypeError("File URL path must not include encoded / characters");
	}
	return decodeURIComponent(pathname);
};

module.exports.fileURLToPath = fileURLToPath;
module.exports.path = path;
module.exports.pathToFileURL = pathToFileURL;
