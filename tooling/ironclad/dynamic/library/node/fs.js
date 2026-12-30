/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore scandir

/**
 * `fs`, the few functions that read and write files and directories whole, or
 * say what a path is: at once, and the same with a callback or a promise.
 */

const { Buffer } = require("./buffer");
const { checkFunction, makeError, wrongType } = require("./errors");
const {
	APPEND_FILE,
	READ_DIRECTORY,
	READ_FILE,
	REAL_PATH,
	STAT,
	WRITE_FILE,
	ask,
	askList,
	encode,
	give
} = require("./system");

// What a native program and Node.js number alike on every system this runs on.
/** @type {Record<number, [string, string]>} */
const ERRORS = {
	1: ["EPERM", "operation not permitted"],
	2: ["ENOENT", "no such file or directory"],
	5: ["EIO", "i/o error"],
	13: ["EACCES", "permission denied"],
	17: ["EEXIST", "file already exists"],
	20: ["ENOTDIR", "not a directory"],
	21: ["EISDIR", "illegal operation on a directory"],
	22: ["EINVAL", "invalid argument"],
	24: ["EMFILE", "too many open files"],
	28: ["ENOSPC", "no space left on device"],
	30: ["EROFS", "read-only file system"]
};

const TYPE_BITS = 0o170000;

/**
 * @template T
 * @param {T | number} answer what the system answered
 * @param {string} call what was asked of it
 * @param {string} name the path
 * @returns {T} the answer, once it is known to be none of its errors
 */
const check = (answer, call, name) => {
	if (typeof answer !== "number" || answer >= 0) return answer;
	const [code, message] = ERRORS[-answer] || ["UNKNOWN", "unknown error"];
	// Reading one opens it well, which is why its path is not said.
	const target = code === "EISDIR" && call === "read" ? "" : ` '${name}'`;
	const error = new Error(`${code}: ${message}, ${call}${target}`);
	error.errno = answer;
	error.code = code;
	error.syscall = call;
	if (target !== "") error.path = name;
	return failWith(error);
};

/**
 * @param {Error} error an error
 * @returns {never} it throws it
 */
const failWith = (error) => {
	throw error;
};

/**
 * @param {unknown} path a path, a `file:` URL or a path's bytes
 * @returns {string} it as text
 */
const pathOf = (path) => {
	let name = path;
	if (path instanceof Uint8Array) {
		name = Buffer.from(path).toString();
	} else if (path !== null && typeof path === "object" && path.protocol) {
		name = require("./url").fileURLToPath(path);
	}
	if (typeof name !== "string") {
		throw wrongType("path", ["string", "Buffer", "URL"], path);
	}
	if (name.includes("\0")) {
		throw makeError(
			TypeError,
			"ERR_INVALID_ARG_VALUE",
			`The argument 'path' must be a string, Uint8Array, or URL without null bytes. Received ${require("./util").inspect(name)}`
		);
	}
	return name;
};

/**
 * @param {unknown} options an encoding, or an object with one
 * @returns {string | undefined} the encoding
 */
const encodingOf = (options) =>
	typeof options === "string"
		? options
		: options === undefined || options === null
			? undefined
			: options.encoding || undefined;

class Stats {
	/**
	 * @param {string[]} items what the system says
	 */
	constructor([mode, size, mtime, atime, ctime, birthtime]) {
		this.mode = Number(mode);
		this.size = Number(size);
		this.atimeMs = Number(atime);
		this.mtimeMs = Number(mtime);
		this.ctimeMs = Number(ctime);
		this.birthtimeMs = Number(birthtime);
		this.atime = new Date(this.atimeMs);
		this.mtime = new Date(this.mtimeMs);
		this.ctime = new Date(this.ctimeMs);
		this.birthtime = new Date(this.birthtimeMs);
	}

	isDirectory() {
		return (this.mode & TYPE_BITS) === 0o040000;
	}

	isFile() {
		return (this.mode & TYPE_BITS) === 0o100000;
	}

	isSymbolicLink() {
		return false;
	}

	isFIFO() {
		return (this.mode & TYPE_BITS) === 0o010000;
	}

	isSocket() {
		return (this.mode & TYPE_BITS) === 0o140000;
	}

	isBlockDevice() {
		return (this.mode & TYPE_BITS) === 0o060000;
	}

	isCharacterDevice() {
		return (this.mode & TYPE_BITS) === 0o020000;
	}
}

/**
 * @param {number} what whether the file is written anew or added to
 * @returns {(path: unknown, data: unknown, options: unknown) => void} writes one
 */
const writerOf = (what) => (path, data, options) => {
	const name = pathOf(path);
	if (typeof data !== "string" && !ArrayBuffer.isView(data)) {
		throw wrongType(
			"data",
			["string", "Buffer", "TypedArray", "DataView"],
			data
		);
	}
	const encoding = encodingOf(options);
	const bytes =
		typeof data !== "string"
			? new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
			: encoding === undefined
				? encode(data)
				: Buffer.from(data, encoding);
	check(give(what, name, bytes), "open", name);
};

/**
 * @param {unknown} path a path
 * @returns {string} it without links, `.` or `..`
 */
const realpathSync = (path) => {
	const name = pathOf(path);
	const answer = askList(REAL_PATH, name);
	if (typeof answer !== "number") return answer[0];

	// The error names the first part of the path that is not there.
	const { resolve, sep } = require("./path");

	const parts = resolve(name).split(sep);
	let part = parts[0];
	for (const next of parts.slice(1)) {
		part += `${sep}${next}`;
		if (askList(STAT, part) === answer) break;
	}
	return check(answer, "lstat", part);
};
realpathSync.native = realpathSync;

const sync = {
	Stats,
	appendFileSync: writerOf(APPEND_FILE),
	existsSync(/** @type {unknown} */ path) {
		try {
			return typeof askList(STAT, pathOf(path)) !== "number";
		} catch (_err) {
			return false;
		}
	},
	readFileSync(/** @type {unknown} */ path, /** @type {unknown} */ options) {
		const name = pathOf(path);
		const bytes = ask(READ_FILE, name);
		check(bytes, bytes === -21 ? "read" : "open", name);
		const encoding = encodingOf(options);
		const buffer = Buffer.from(bytes.buffer);
		return encoding === undefined || encoding === "buffer"
			? buffer
			: buffer.toString(encoding);
	},
	readdirSync(/** @type {unknown} */ path, /** @type {unknown} */ options) {
		const name = pathOf(path);
		const items = check(askList(READ_DIRECTORY, name), "scandir", name);
		if (options && options.withFileTypes) {
			const { join } = require("./path");

			return items.map((item) => {
				const stat = new Stats(
					check(askList(STAT, join(name, item)), "stat", join(name, item))
				);
				return Object.assign(Object.create(Stats.prototype), {
					name: item,
					parentPath: name,
					path: name,
					mode: stat.mode
				});
			});
		}
		return items;
	},
	statSync(/** @type {unknown} */ path, /** @type {unknown} */ options) {
		const name = pathOf(path);
		const items = askList(STAT, name);
		if (items === -2 && options && options.throwIfNoEntry === false) {
			return undefined;
		}
		return new Stats(check(items, "stat", name));
	},
	realpathSync,
	writeFileSync: writerOf(WRITE_FILE)
};

/** @type {Record<string, Function>} */
const later = {};
/** @type {Record<string, Function>} */
const promises = {};
for (const name of [
	"appendFile",
	"readFile",
	"readdir",
	"realpath",
	"stat",
	"writeFile"
]) {
	const run = sync[`${name}Sync`];
	// Done at once; only the answer waits, as Node.js's does.
	later[name] = (/** @type {unknown[]} */ ...args) => {
		const callback = args.pop();
		checkFunction(callback, "cb");
		let error = null;
		let result;
		try {
			result = run(...args);
		} catch (err) {
			if (err.syscall === undefined) throw err;
			error = err;
		}
		setImmediate(() => {
			if (error === null) callback(null, result);
			else callback(error);
		});
	};
	promises[name] = async (/** @type {unknown[]} */ ...args) => run(...args);
}
later.realpath.native = later.realpath;

module.exports = {
	...sync,
	...later,
	exists: (
		/** @type {unknown} */ path,
		/** @type {(exists: boolean) => void} */ callback
	) => {
		const isThere = sync.existsSync(path);
		setImmediate(() => {
			callback(isThere);
		});
	},
	promises
};
