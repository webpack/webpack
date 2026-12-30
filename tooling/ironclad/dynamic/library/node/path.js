/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `path`: paths of POSIX and of Windows as text, without asking the system
 * for more than where the program runs.
 */

const { checkString, wrongType } = require("./errors");
const { PLATFORM, WORKING_DIRECTORY, askList } = require("./system");

/**
 * @param {string} unit a unit of a path of Windows
 * @returns {boolean} whether it separates names there
 */
const isSeparator = (unit) => unit === "/" || unit === "\\";

/**
 * @param {string} unit a unit of a path
 * @returns {boolean} whether it separates names
 */
const isSlash = (unit) => unit === "/";

/**
 * @param {string | undefined} unit a unit of a path
 * @returns {boolean} whether it names a drive
 */
const isLetter = (unit) => unit !== undefined && /^[A-Za-z]$/.test(unit);

/**
 * Resolves the `.` and `..` of a path without its root.
 * @param {string} path the path
 * @param {boolean} allowsAbove whether it may start with `..`
 * @param {string} separator what goes between its names
 * @param {(unit: string) => boolean} separates what separates them now
 * @returns {string} it
 */
const normalizeNames = (path, allowsAbove, separator, separates) => {
	/** @type {string[]} */
	const names = [];
	let start = 0;
	for (let i = 0; i <= path.length; i++) {
		if (i < path.length && !separates(path[i])) continue;
		const name = path.slice(start, i);
		start = i + 1;
		if (name === "" || name === ".") continue;
		if (name !== "..") names.push(name);
		else if (names.length > 0 && names[names.length - 1] !== "..") names.pop();
		else if (allowsAbove) names.push(name);
	}
	return names.join(separator);
};

/**
 * @param {string} path a path
 * @param {number} from where its names start
 * @param {(unit: string) => boolean} separates what separates them
 * @returns {{ start: number, end: number }} where its last name is
 */
const lastName = (path, from, separates) => {
	let end = path.length;
	while (end > from && separates(path[end - 1])) end--;
	let start = end;
	while (start > from && !separates(path[start - 1])) start--;
	return { start, end };
};

/**
 * @param {string} name a name
 * @returns {string} what follows its last dot, with it; a name that starts with its only one has none
 */
const extensionOf = (name) => {
	const at = name.lastIndexOf(".");
	return at < 1 || name === ".." ? "" : name.slice(at);
};

/**
 * @param {string} path a path
 * @param {number} from where its names start
 * @param {string} name the last one
 * @param {unknown} suffix what is taken off it
 * @returns {string} the name without
 */
const withoutSuffix = (path, from, name, suffix) => {
	if (suffix === undefined || suffix === "") return name;
	if (path === suffix) return "";
	// Nothing but separators, which Node.js then gives as they are.
	if (name === "" && suffix.length <= path.length) return path.slice(from);
	return name !== suffix && name.endsWith(suffix)
		? name.slice(0, name.length - suffix.length)
		: name;
};

/**
 * @param {unknown} parts what `format` is given
 * @param {string} separator what goes between a directory and a name
 * @returns {string} the path
 */
const formatPath = (parts, separator) => {
	if (parts === null || typeof parts !== "object") {
		throw wrongType("pathObject", "object", parts);
	}
	const directory = parts.dir || parts.root;
	const extension = parts.ext
		? `${parts.ext[0] === "." ? "" : "."}${parts.ext}`
		: "";
	const base = parts.base || `${parts.name || ""}${extension}`;
	if (!directory) return base;
	return directory === parts.root
		? `${directory}${base}`
		: `${directory}${separator}${base}`;
};

const [platform] = askList(PLATFORM, "");
const workingDirectory = () => askList(WORKING_DIRECTORY, "")[0];

const posix = {
	resolve(...paths) {
		let resolved = "";
		let isAbsolute = false;
		for (let i = paths.length - 1; i >= -1 && !isAbsolute; i--) {
			const path = i >= 0 ? paths[i] : workingDirectory();
			checkString(path, `paths[${i}]`);
			if (path.length === 0) continue;
			resolved = `${path}/${resolved}`;
			isAbsolute = path[0] === "/";
		}
		resolved = normalizeNames(resolved, !isAbsolute, "/", isSlash);
		if (isAbsolute) return `/${resolved}`;
		return resolved.length > 0 ? resolved : ".";
	},
	normalize(path) {
		checkString(path, "path");
		if (path.length === 0) return ".";
		const isAbsolute = path[0] === "/";
		const isDirectory = path[path.length - 1] === "/";
		let normal = normalizeNames(path, !isAbsolute, "/", isSlash);
		if (normal.length === 0) {
			if (isAbsolute) return "/";
			return isDirectory ? "./" : ".";
		}
		if (isDirectory) normal += "/";
		return isAbsolute ? `/${normal}` : normal;
	},
	isAbsolute(path) {
		checkString(path, "path");
		return path.length > 0 && path[0] === "/";
	},
	join(...paths) {
		const names = [];
		for (let i = 0; i < paths.length; i++) {
			checkString(paths[i], "path");
			if (paths[i].length > 0) names.push(paths[i]);
		}
		return names.length === 0 ? "." : posix.normalize(names.join("/"));
	},
	relative(from, to) {
		checkString(from, "from");
		checkString(to, "to");
		if (from === to) return "";
		const source = posix.resolve(from);
		const target = posix.resolve(to);
		if (source === target) return "";
		return relativeNames(source.slice(1), target.slice(1), "/", (name) => name);
	},
	toNamespacedPath(path) {
		return path;
	},
	dirname(path) {
		checkString(path, "path");
		const isAbsolute = path[0] === "/";
		const { start } = lastName(path, isAbsolute ? 1 : 0, isSlash);
		if (start === 0) return ".";
		if (isAbsolute && start === 2) return "//";
		return path.slice(0, start === 1 ? 1 : start - 1);
	},
	basename(path, suffix) {
		if (suffix !== undefined) checkString(suffix, "suffix");
		checkString(path, "path");
		const { start, end } = lastName(path, 0, isSlash);
		return withoutSuffix(path, 0, path.slice(start, end), suffix);
	},
	extname(path) {
		checkString(path, "path");
		const { start, end } = lastName(path, 0, isSlash);
		return extensionOf(path.slice(start, end));
	},
	format(pathObject) {
		return formatPath(pathObject, "/");
	},
	parse(path) {
		checkString(path, "path");
		const root = path[0] === "/" ? "/" : "";
		const { start, end } = lastName(path, root.length, isSlash);
		const base = path.slice(start, end);
		const ext = extensionOf(base);
		const dir = start > root.length ? path.slice(0, start - 1) : root;
		return {
			root,
			dir,
			base,
			ext,
			name: base.slice(0, base.length - ext.length)
		};
	},
	sep: "/",
	delimiter: ":",
	win32: undefined,
	posix: undefined
};

/**
 * @param {string} from an absolute path without its root, normal
 * @param {string} to another
 * @param {string} separator what goes between names
 * @param {(name: string) => string} fold makes equal names the same
 * @returns {string} how the one is reached from the other
 */
const relativeNames = (from, to, separator, fold) => {
	const source = from.split(separator).filter((name) => name !== "");
	const target = to.split(separator).filter((name) => name !== "");
	let common = 0;
	while (
		common < source.length &&
		common < target.length &&
		fold(source[common]) === fold(target[common])
	) {
		common++;
	}
	return [
		...source.slice(common).map(() => ".."),
		...target.slice(common)
	].join(separator);
};

/**
 * A path of Windows split at its root.
 * @typedef {object} WindowsRoot
 * @property {string} device its drive or its share, `""` for none
 * @property {boolean} isAbsolute whether it starts at the root of that
 * @property {number} length how many units both take
 * @property {boolean} isShare whether it is a share of the network
 */

/**
 * @param {string} path a path of Windows
 * @param {boolean} knowsDevices whether `\\\\.\\name` is a device rather than a share
 * @returns {WindowsRoot} its root
 */
const rootOf = (path, knowsDevices) => {
	const none = { device: "", isAbsolute: false, length: 0, isShare: false };
	if (path.length === 0) return none;
	if (isSeparator(path[0])) {
		const root = { device: "", isAbsolute: true, length: 1, isShare: false };
		if (path.length < 2 || !isSeparator(path[1])) return root;
		// `\\server\share`
		let at = 2;
		while (at < path.length && !isSeparator(path[at])) at++;
		if (at === 2 || at === path.length) return root;
		const server = path.slice(2, at);
		let share = at;
		while (share < path.length && isSeparator(path[share])) share++;
		if (share === path.length) return root;
		let end = share;
		while (end < path.length && !isSeparator(path[end])) end++;
		if (knowsDevices && (server === "." || server === "?")) {
			// `\\.\pipe` is a device, not a share.
			return {
				device: `\\\\${server}`,
				isAbsolute: true,
				length: 4,
				isShare: false
			};
		}
		return {
			device: `\\\\${server}\\${path.slice(share, end)}`,
			isAbsolute: true,
			length: end < path.length ? end + 1 : end,
			isShare: true
		};
	}
	if (path.length > 1 && isLetter(path[0]) && path[1] === ":") {
		const isAbsolute = path.length > 2 && isSeparator(path[2]);
		return {
			device: path.slice(0, 2),
			isAbsolute,
			length: isAbsolute ? 3 : 2,
			isShare: false
		};
	}
	return none;
};

const win32 = {
	resolve(...paths) {
		let device = "";
		let resolved = "";
		let isAbsolute = false;
		for (let i = paths.length - 1; i >= -1; i--) {
			let path;
			if (i >= 0) {
				path = paths[i];
				checkString(path, `paths[${i}]`);
				if (path.length === 0) continue;
			} else {
				path = workingDirectory();
				if (
					device.length > 0 &&
					path.slice(0, 2).toLowerCase() !== device.toLowerCase() &&
					path[2] === "\\"
				) {
					path = `${device}\\`;
				}
			}
			const root = rootOf(path, true);
			if (root.device.length > 0) {
				if (device.length === 0) ({ device } = root);
				else if (root.device.toLowerCase() !== device.toLowerCase()) continue;
			}
			if (!isAbsolute) {
				resolved = `${path.slice(root.length)}\\${resolved}`;
				({ isAbsolute } = root);
			}
			if (isAbsolute && device.length > 0) break;
		}
		resolved = normalizeNames(resolved, !isAbsolute, "\\", isSeparator);
		return `${device}${isAbsolute ? "\\" : ""}${resolved}` || ".";
	},
	normalize(path) {
		checkString(path, "path");
		if (path.length === 0) return ".";
		if (path.length === 1) return path === "/" ? "\\" : path;
		const { device, isAbsolute, length, isShare } = rootOf(path, true);
		if (isShare && length === path.length && !isSeparator(path[length - 1])) {
			return `${device}\\`;
		}
		let tail = normalizeNames(
			path.slice(length),
			!isAbsolute,
			"\\",
			isSeparator
		);
		if (tail.length === 0 && !isAbsolute) tail = ".";
		if (tail.length > 0 && isSeparator(path[path.length - 1])) tail += "\\";
		if (
			!isAbsolute &&
			device === "" &&
			((isLetter(tail[0]) && tail[1] === ":") || /:(?:[\\/]|$)/.test(path))
		) {
			// A name with a colon must not become a drive.
			return `.\\${tail}`;
		}
		return `${device}${isAbsolute ? "\\" : ""}${tail}`;
	},
	isAbsolute(path) {
		checkString(path, "path");
		return rootOf(path, true).isAbsolute;
	},
	join(...paths) {
		const names = [];
		for (let i = 0; i < paths.length; i++) {
			checkString(paths[i], "path");
			if (paths[i].length > 0) names.push(paths[i]);
		}
		if (names.length === 0) return ".";
		let joined = names.join("\\");
		// Two separators at the start name a share only when the first part does.
		const [first] = names;
		let slashes = 0;
		while (slashes < first.length && isSeparator(first[slashes])) slashes++;
		if (slashes !== 2 || first.length === 2) {
			let end = 0;
			while (end < joined.length && isSeparator(joined[end])) end++;
			if (end > 1) joined = `\\${joined.slice(end)}`;
		}
		return win32.normalize(joined);
	},
	relative(from, to) {
		checkString(from, "from");
		checkString(to, "to");
		if (from === to) return "";
		const source = win32.resolve(from);
		const target = win32.resolve(to);
		if (source.toLowerCase() === target.toLowerCase()) return "";
		const root = rootOf(source, true).device;
		if (root.toLowerCase() !== rootOf(target, true).device.toLowerCase()) {
			return target;
		}
		return relativeNames(
			source.slice(root.length),
			target.slice(root.length),
			"\\",
			(name) => name.toLowerCase()
		);
	},
	toNamespacedPath(path) {
		if (typeof path !== "string" || path.length === 0) return path;
		const resolved = win32.resolve(path);
		if (resolved.length < 3) return path;
		if (resolved.startsWith("\\\\")) {
			return resolved[2] === "?" || resolved[2] === "."
				? path
				: `\\\\?\\UNC\\${resolved.slice(2)}`;
		}
		return isLetter(resolved[0]) && resolved[1] === ":" && resolved[2] === "\\"
			? `\\\\?\\${resolved}`
			: path;
	},
	dirname(path) {
		checkString(path, "path");
		if (path.length === 0) return ".";
		const { length } = rootOf(path, false);
		const { start } = lastName(path, length, isSeparator);
		if (start === 0) return ".";
		return path.slice(0, start === length ? length : start - 1);
	},
	basename(path, suffix) {
		if (suffix !== undefined) checkString(suffix, "suffix");
		checkString(path, "path");
		const from =
			path.length > 1 && isLetter(path[0]) && path[1] === ":" ? 2 : 0;
		const { start, end } = lastName(path, from, isSeparator);
		return withoutSuffix(path, from, path.slice(start, end), suffix);
	},
	extname(path) {
		return extensionOf(win32.basename(path));
	},
	format(pathObject) {
		return formatPath(pathObject, "\\");
	},
	parse(path) {
		checkString(path, "path");
		const { length } = rootOf(path, false);
		const root = path.slice(0, length);
		const { start, end } = lastName(path, length, isSeparator);
		const base = path.slice(start, end);
		const ext = extensionOf(base);
		const dir = start > length ? path.slice(0, start - 1) : root;
		return {
			root,
			dir,
			base,
			ext,
			name: base.slice(0, base.length - ext.length)
		};
	},
	sep: "\\",
	delimiter: ";",
	win32: undefined,
	posix: undefined
};

for (const own of [posix, win32]) {
	own.win32 = win32;
	own.posix = posix;
	own._makeLong = own.toNamespacedPath;
}

module.exports = platform === "win32" ? win32 : posix;
