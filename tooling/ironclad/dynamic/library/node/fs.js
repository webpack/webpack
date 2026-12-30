/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore scandir opendir datasync futime ftruncate fchmod utime

/**
 * `fs`: files and directories, at once, and the same with a callback or a
 * promise, where only the answer waits.
 */

const { Buffer } = require("./buffer");
const {
	checkFunction,
	checkObject,
	invalidValue,
	makeError,
	notSupported,
	outOfRange,
	wrongType
} = require("./errors");
const EventEmitter = require("./events");
const constants = require("./fs-constants");
const { control, errorFrom, follow } = require("./handles");
const {
	APPEND_FILE,
	CHANGE,
	MAKE_TEMPORARY,
	OPEN,
	READ,
	READ_DIRECTORY,
	READ_FILE,
	READ_LINK,
	REAL_PATH,
	STAT,
	STAT_DESCRIPTOR,
	STAT_LINK,
	WATCH,
	WRITE_DESCRIPTOR,
	WRITE_FILE,
	ask,
	askList,
	askValue,
	encode,
	give,
	systemError
} = require("./system");

/**
 * @template T
 * @param {T | number} answer what the system answered
 * @param {string} call what was asked of it
 * @param {string=} name the path
 * @param {string=} other the other path, when there are two
 * @returns {T} the answer, once it is known to be none of its errors
 */
const check = (answer, call, name, other) => {
	if (typeof answer !== "number" || answer >= 0) return answer;
	const error = systemError(
		answer,
		call,
		name === undefined
			? ""
			: other === undefined
				? ` '${name}'`
				: ` '${name}' -> '${other}'`
	);
	if (name !== undefined) error.path = name;
	if (other !== undefined) error.dest = other;
	throw error;
};

/**
 * @param {unknown} path a path, a `file:` URL or a path's bytes
 * @param {string=} argument what the argument is called
 * @returns {string} it as text
 */
const pathOf = (path, argument = "path") => {
	let name = path;
	if (path instanceof Uint8Array) {
		name = Buffer.from(path).toString();
	} else if (path !== null && typeof path === "object" && path.protocol) {
		name = require("./url").fileURLToPath(path);
	}
	if (typeof name !== "string") {
		throw wrongType(argument, ["string", "Buffer", "URL"], path);
	}
	if (name.includes("\0")) {
		throw invalidValue(
			argument,
			name,
			"must be a string, Uint8Array, or URL without null bytes"
		);
	}
	return name;
};

/**
 * @param {unknown} descriptor an open file's number
 * @returns {number} it
 */
const descriptorOf = (descriptor) => {
	if (typeof descriptor !== "number") {
		throw wrongType("fd", "number", descriptor);
	}
	if (!(descriptor >= 0 && descriptor <= 2147483647)) {
		throw outOfRange("fd", ">= 0 && <= 2147483647", descriptor);
	}
	return descriptor;
};

const optionsOf = (/** @type {unknown} */ options) =>
	typeof options === "string" ? { encoding: options } : options || {};

/**
 * @param {unknown} options an encoding, or an object with one
 * @returns {string | undefined} the encoding, `undefined` for bytes
 */
const encodingOf = (options) => {
	const { encoding } = optionsOf(options);
	if (!encoding || encoding === "buffer") return undefined;
	if (!Buffer.isEncoding(encoding)) {
		throw invalidValue("encoding", encoding, "is invalid encoding");
	}
	return encoding;
};

/**
 * @param {string} name a name the system gave
 * @param {unknown} options an encoding, or an object with one
 * @returns {string | Buffer} it as that asks
 */
const nameAs = (name, options) => {
	const { encoding = "utf8" } = optionsOf(options);
	if (encoding === "buffer") return Buffer.from(name);
	return !encoding || encoding === "utf8"
		? name
		: Buffer.from(name).toString(encoding);
};

/**
 * @param {unknown} mode the bits of a mode, or a text of them in octal
 * @param {number} fallback what it is when it is not given
 * @returns {number} it
 */
const modeOf = (mode, fallback) => {
	if (mode === undefined || mode === null) return fallback;
	const number = typeof mode === "string" ? Number.parseInt(mode, 8) : mode;
	if (typeof number !== "number") throw wrongType("mode", "number", mode);
	if (Number.isNaN(number)) {
		throw invalidValue(
			"mode",
			mode,
			"must be a 32-bit unsigned integer or an octal string"
		);
	}
	return number;
};

const {
	O_APPEND,
	O_CREAT,
	O_EXCL,
	O_RDWR,
	O_SYNC = 0,
	O_TRUNC,
	O_WRONLY,
	S_IFBLK,
	S_IFCHR,
	S_IFDIR,
	S_IFIFO,
	S_IFLNK,
	S_IFMT,
	S_IFREG,
	S_IFSOCK
} = constants;

/**
 * @param {unknown} flags how a file is opened: `r`, `w+`, `ax` or the bits of that
 * @returns {number} the bits
 */
const flagsOf = (flags) => {
	if (flags === undefined || flags === null) return 0;
	if (typeof flags === "number") return flags;
	const match = /^([rwa])([sx+]*)$/.exec(`${flags}`.replace(/^([sx])a/, "a$1"));
	const [, base = "", rest = ""] = match || [];
	const isExclusive = rest.includes("x");
	if (match === null || (base === "r" && isExclusive)) {
		throw invalidValue("flags", flags);
	}
	return (
		(base === "r" ? 0 : O_CREAT | (base === "w" ? O_TRUNC : O_APPEND)) |
		(rest.includes("+") ? O_RDWR : base === "r" ? 0 : O_WRONLY) |
		(isExclusive ? O_EXCL : 0) |
		(rest.includes("s") ? O_SYNC : 0)
	);
};

/**
 * @param {string} name what is changed
 * @param {(string | number)[]} parts what with
 * @returns {Uint8Array | number} the system's answer
 */
const change = (name, ...parts) => ask(CHANGE, [name, ...parts].join("\0"));

// What a path is

const KINDS = {
	isDirectory: S_IFDIR,
	isFile: S_IFREG,
	isBlockDevice: S_IFBLK,
	isCharacterDevice: S_IFCHR,
	isSymbolicLink: S_IFLNK,
	isFIFO: S_IFIFO,
	isSocket: S_IFSOCK
};

class Stats {
	/**
	 * @param {string[]=} items what the system says
	 */
	constructor(items = []) {
		const [
			mode,
			size,
			mtime,
			atime,
			ctime,
			birthtime,
			device,
			inode,
			links,
			user,
			group,
			special,
			blockSize,
			blocks
		] = items.map(Number);
		this.dev = device;
		this.mode = mode;
		this.nlink = links;
		this.uid = user;
		this.gid = group;
		this.rdev = special;
		this.blksize = blockSize;
		this.ino = inode;
		this.size = size;
		this.blocks = blocks;
		this.atimeMs = atime;
		this.mtimeMs = mtime;
		this.ctimeMs = ctime;
		this.birthtimeMs = birthtime;
	}
}
for (const name of ["atime", "mtime", "ctime", "birthtime"]) {
	const define = (/** @type {Stats} */ stats, /** @type {unknown} */ value) => {
		Object.defineProperty(stats, name, {
			value,
			configurable: true,
			enumerable: true,
			writable: true
		});
		return value;
	};
	Object.defineProperty(Stats.prototype, name, {
		get() {
			// To the millisecond nearest, as a `Date` has no less.
			return define(this, new Date(Math.floor(this[`${name}Ms`] + 0.5)));
		},
		set(value) {
			define(this, value);
		},
		configurable: true,
		enumerable: true
	});
}

/**
 * An item of a directory.
 */
class Dirent {
	/**
	 * @param {string | Buffer} name its name
	 * @param {string} path where it is
	 * @param {number} kind the bits of its mode that say what it is
	 */
	constructor(name, path, kind) {
		this.name = name;
		this.parentPath = path;
		this.path = path;
		Object.defineProperty(this, "kind", { value: kind });
	}
}
for (const [name, kind] of Object.entries(KINDS)) {
	Stats.prototype[name] = function () {
		return (this.mode & S_IFMT) === kind;
	};
	Dirent.prototype[name] = function () {
		return this.kind === kind;
	};
}

/**
 * @param {number} what whether a link is followed
 * @param {string} call the function of the system
 * @returns {(path: unknown, options?: object) => Stats | undefined} says what a path is
 */
const statOf = (what, call) => (path, options) => {
	const name = pathOf(path);
	if (options && options.bigint) {
		throw notSupported(`fs.${call} with \`bigint\``);
	}
	const items = askList(what, name);
	if (
		(items === -2 || items === -20) &&
		options &&
		options.throwIfNoEntry === false
	) {
		return undefined;
	}
	return new Stats(check(items, call, name));
};

/**
 * @param {string} name a path
 * @returns {number} the bits of its mode that say what it is, a link for itself, `0` for nothing there
 */
const kindOf = (name) => {
	const items = askList(STAT_LINK, name);
	return typeof items === "number" ? 0 : Number(items[0]) & S_IFMT;
};

/**
 * @param {unknown} path a path
 * @param {unknown} options an encoding, or an object with one
 * @returns {string | Buffer} it without links, `.` or `..`
 */
const realpathSync = (path, options) => {
	const name = pathOf(path);
	const answer = askList(REAL_PATH, name);
	if (typeof answer !== "number") return nameAs(answer[0], options);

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
realpathSync.native = (path, options) => {
	const name = pathOf(path);
	return nameAs(check(askList(REAL_PATH, name), "realpath", name)[0], options);
};

// Open files

/**
 * @param {unknown} path a path
 * @param {unknown=} flags how it is opened
 * @param {unknown=} mode what a new file may be used for
 * @returns {number} its descriptor
 */
const openSync = (path, flags, mode) => {
	const name = pathOf(path);
	const request = `${name}\0${flagsOf(flags)}\0${modeOf(mode, 0o666)}`;
	return Number(check(askList(OPEN, request), "open", name)[0]);
};

const closeSync = (/** @type {unknown} */ descriptor) => {
	check(change("close", descriptorOf(descriptor)), "close");
};

/**
 * @param {unknown} buffer bytes
 * @param {unknown[]} rest an offset, a length and a position, or an object with them
 * @returns {{ view: Uint8Array, position: number | string }} the part meant, and where it is in the file
 */
const partOf = (buffer, rest) => {
	if (!ArrayBuffer.isView(buffer)) {
		throw wrongType("buffer", ["Buffer", "TypedArray", "DataView"], buffer);
	}
	const isObject = rest[0] !== null && typeof rest[0] === "object";
	const {
		offset = 0,
		length = buffer.byteLength - (offset || 0),
		position = null
	} = isObject
		? rest[0]
		: {
				offset: rest[0] === null ? 0 : rest[0],
				length: rest[1] === null ? undefined : rest[1],
				position: rest[2]
			};
	if (!Number.isInteger(offset) || offset < 0) {
		throw outOfRange(
			"offset",
			Number.isInteger(offset)
				? `>= 0 && <= ${Number.MAX_SAFE_INTEGER}`
				: "an integer",
			offset
		);
	}
	if (length < 0 || offset + length > buffer.byteLength) {
		throw outOfRange(
			"length",
			length < 0 ? ">= 0" : `<= ${buffer.byteLength - offset}`,
			length
		);
	}
	return {
		view: new Uint8Array(buffer.buffer, buffer.byteOffset + offset, length),
		position: position === null || Number(position) < 0 ? "" : Number(position)
	};
};

const readSync = (
	/** @type {unknown} */ descriptor,
	/** @type {unknown} */ buffer,
	/** @type {unknown[]} */ ...rest
) => {
	const file = descriptorOf(descriptor);
	const { view, position } = partOf(buffer, rest);
	if (view.length === 0) return 0;
	const bytes = check(
		ask(READ, `${file}\0${view.length}\0${position}`),
		"read"
	);
	view.set(bytes);
	return bytes.length;
};

const writeSync = (
	/** @type {unknown} */ descriptor,
	/** @type {unknown} */ data,
	/** @type {unknown[]} */ ...rest
) => {
	const file = descriptorOf(descriptor);
	if (ArrayBuffer.isView(data) && rest[0] > data.byteLength) {
		throw outOfRange("offset", `<= ${data.byteLength}`, rest[0]);
	}
	const { view, position } =
		typeof data === "string"
			? partOf(Buffer.from(data, rest[1] || "utf8"), [0, null, rest[0]])
			: partOf(data, rest);
	return check(give(WRITE_DESCRIPTOR, `${file}\0${position}`, view), "write");
};

/**
 * @param {(descriptor: unknown, part: Uint8Array, offset: number, length: number, position: number | null) => number} run reads or writes one part
 * @returns {(descriptor: unknown, buffers: Uint8Array[], position?: number | null) => number} does so with several
 */
const several = (run) => (descriptor, buffers, position) => {
	if (!Array.isArray(buffers)) {
		throw wrongType("buffers", "ArrayBufferView[]", buffers);
	}
	let count = 0;
	for (const buffer of buffers) {
		const at = typeof position === "number" ? position + count : null;
		const done = run(descriptor, buffer, 0, buffer.byteLength, at);
		count += done;
		if (done < buffer.byteLength) break;
	}
	return count;
};

// Whole files

/**
 * @param {number} descriptor an open file
 * @returns {Buffer} the rest of it
 */
const readRest = (descriptor) => {
	/** @type {Uint8Array[]} */
	const parts = [];
	for (;;) {
		const part = check(ask(READ, `${descriptor}\0${65536}\0`), "read");
		if (part.length === 0) return Buffer.concat(parts);
		parts.push(part);
	}
};

const readFileSync = (
	/** @type {unknown} */ path,
	/** @type {unknown=} */ options
) => {
	const encoding = encodingOf(options);
	const { flag = "r" } = optionsOf(options);
	let buffer;
	if (typeof path === "number") {
		buffer = readRest(descriptorOf(path));
	} else if (flag === "r") {
		const name = pathOf(path);
		const bytes = ask(READ_FILE, name);
		// Reading a directory opens it well, which is why its path is not said.
		if (bytes === -21) check(bytes, "read");
		buffer = Buffer.from(check(bytes, "open", name).buffer);
	} else {
		const descriptor = openSync(path, flag);
		try {
			buffer = readRest(descriptor);
		} finally {
			closeSync(descriptor);
		}
	}
	return encoding === undefined ? buffer : buffer.toString(encoding);
};

/**
 * @param {number} what whether the file is written anew or added to
 * @param {string} usual how it is opened then
 * @returns {(path: unknown, data: unknown, options?: unknown) => void} writes one
 */
const writerOf = (what, usual) => (path, data, options) => {
	if (typeof data !== "string" && !ArrayBuffer.isView(data)) {
		throw wrongType(
			"data",
			["string", "Buffer", "TypedArray", "DataView"],
			data
		);
	}
	const { flag = usual, mode } = optionsOf(options);
	const encoding = encodingOf(options);
	const bytes =
		typeof data !== "string"
			? new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
			: encoding === undefined
				? encode(data)
				: Buffer.from(data, encoding);
	if (typeof path !== "number" && flag === usual && mode === undefined) {
		const name = pathOf(path);
		check(give(what, name, bytes), "open", name);
		return;
	}
	const isOpen = typeof path === "number";
	const descriptor = isOpen ? descriptorOf(path) : openSync(path, flag, mode);
	try {
		let at = 0;
		while (at < bytes.length) at += writeSync(descriptor, bytes, at);
	} finally {
		if (!isOpen) closeSync(descriptor);
	}
};

// Directories

/**
 * @param {string} name a directory
 * @param {string} inner where it is in the one that was asked for
 * @param {object} options what is asked of it
 * @returns {(string | Buffer | Dirent)[]} what is in it
 */
const listDirectory = (name, inner, options) => {
	const { join } = require("./path");

	const items = check(askList(READ_DIRECTORY, name), "scandir", name);
	/** @type {(string | Buffer | Dirent)[]} */
	const result = [];
	/** @type {string[]} */
	const directories = [];
	for (const item of items) {
		const path = join(name, item);
		const kind = options.withFileTypes || options.recursive ? kindOf(path) : 0;
		result.push(
			options.withFileTypes
				? new Dirent(nameAs(item, options), name, kind)
				: nameAs(inner === "" ? item : join(inner, item), options)
		);
		if (options.recursive && kind === S_IFDIR) directories.push(item);
	}
	for (const item of directories) {
		result.push(
			...listDirectory(
				join(name, item),
				inner === "" ? item : join(inner, item),
				options
			)
		);
	}
	return result;
};

const readdirSync = (
	/** @type {unknown} */ path,
	/** @type {unknown=} */ options
) => listDirectory(pathOf(path), "", optionsOf(options));

/**
 * @param {string} name a directory, whose parents are made too
 * @param {number} mode what it may be used for
 * @returns {string | undefined} the first one that was made
 */
const makeDirectories = (name, mode) => {
	const { dirname } = require("./path");

	const answer = change("mkdir", name, mode);
	if (typeof answer !== "number") return name;
	const stat = askList(STAT, name);
	if (typeof stat !== "number") {
		if ((Number(stat[0]) & S_IFMT) === S_IFDIR) return undefined;
		return check(answer, "mkdir", name);
	}
	const parent = dirname(name);
	if (answer !== -2 || parent === name) return check(answer, "mkdir", name);
	const first = makeDirectories(parent, mode);
	check(change("mkdir", name, mode), "mkdir", name);
	return first === undefined ? name : first;
};

const mkdirSync = (
	/** @type {unknown} */ path,
	/** @type {unknown=} */ options
) => {
	const name = pathOf(path);
	const { mode = 0o777, recursive = false } =
		options !== null && typeof options === "object"
			? options
			: { mode: options };
	const bits = modeOf(mode, 0o777);
	if (!recursive) {
		check(change("mkdir", name, bits), "mkdir", name);
		return undefined;
	}
	return makeDirectories(require("./path").resolve(name), bits);
};

const mkdtempSync = (
	/** @type {unknown} */ prefix,
	/** @type {unknown=} */ options
) => {
	const name = pathOf(prefix, "prefix");
	const answer = askList(MAKE_TEMPORARY, name);
	return nameAs(check(answer, "mkdtemp", `${name}XXXXXX`)[0], options);
};

const unlinkSync = (/** @type {unknown} */ path) => {
	const name = pathOf(path);
	check(change("unlink", name), "unlink", name);
};

/**
 * @param {string} name a directory
 * @returns {void}
 */
const removeDirectory = (name) => {
	const { join } = require("./path");

	for (const item of check(askList(READ_DIRECTORY, name), "scandir", name)) {
		const path = join(name, item);
		if (kindOf(path) === S_IFDIR) removeDirectory(path);
		else unlinkSync(path);
	}
	check(change("rmdir", name), "rmdir", name);
};

const rmdirSync = (
	/** @type {unknown} */ path,
	/** @type {object=} */ options
) => {
	const name = pathOf(path);
	if (options && options.recursive && kindOf(name) === S_IFDIR) {
		removeDirectory(name);
	} else {
		check(change("rmdir", name), "rmdir", name);
	}
};

const rmSync = (
	/** @type {unknown} */ path,
	/** @type {object=} */ options
) => {
	const name = pathOf(path);
	const { force = false, recursive = false } = options || {};
	const answer = askList(STAT_LINK, name);
	if (answer === -2 && force) return;
	const [mode] = check(answer, "lstat", name);
	if ((Number(mode) & S_IFMT) !== S_IFDIR) {
		unlinkSync(name);
	} else if (recursive) {
		removeDirectory(name);
	} else {
		const error = makeError(
			Error,
			"ERR_FS_EISDIR",
			`Path is a directory: rm returned EISDIR (is a directory) ${name}`
		);
		error.name = "SystemError";
		error.errno = 21;
		error.syscall = "rm";
		error.path = name;
		throw error;
	}
};

const copyFileSync = (
	/** @type {unknown} */ from,
	/** @type {unknown} */ to,
	/** @type {number=} */ mode
) => {
	const source = pathOf(from, "src");
	const target = pathOf(to, "dest");
	const bytes = ask(READ_FILE, source);
	check(bytes, "copyfile", source, target);
	const [bits] = askList(STAT, source);
	const flags = mode & constants.COPYFILE_EXCL ? "wx" : "w";
	const request = `${target}\0${flagsOf(flags)}\0${Number(bits) & 0o777}`;
	const [descriptor] = check(
		askList(OPEN, request),
		"copyfile",
		source,
		target
	);
	try {
		let at = 0;
		while (at < bytes.length) {
			at += writeSync(Number(descriptor), bytes, at);
		}
	} finally {
		closeSync(Number(descriptor));
	}
};

/**
 * `cpSync`, of files, directories and links.
 * @param {unknown} from what is copied
 * @param {unknown} to where
 * @param {object=} options how
 * @returns {void}
 */
const cpSync = (from, to, options = {}) => {
	const { join } = require("./path");

	const source = pathOf(from, "src");
	const target = pathOf(to, "dest");
	const {
		errorOnExist = false,
		filter,
		force = true,
		recursive = false
	} = options;
	if (filter !== undefined) {
		checkFunction(filter, "options.filter");
		if (!filter(source, target)) return;
	}
	const stat = (options.dereference ? sync.statSync : sync.lstatSync)(source);
	if (stat.isDirectory()) {
		if (!recursive) {
			throw makeError(
				Error,
				"ERR_FS_EISDIR",
				`Recursive option not enabled, cannot copy a directory: cp returned EISDIR (${source} is a directory (not copied)) ${source}`
			);
		}
		if (kindOf(target) === 0) mkdirSync(target, { recursive: true });
		for (const item of readdirSync(source)) {
			cpSync(join(source, item), join(target, item), options);
		}
		return;
	}
	if (kindOf(target) !== 0) {
		if (!force && errorOnExist) {
			throw makeError(
				Error,
				"ERR_FS_CP_EEXIST",
				`Target already exists: cp returned EEXIST (${target} already exists) ${target}`
			);
		}
		if (!force) return;
		if (stat.isSymbolicLink()) unlinkSync(target);
	}
	if (stat.isSymbolicLink()) {
		const { dirname, resolve } = require("./path");

		sync.symlinkSync(
			resolve(dirname(source), sync.readlinkSync(source)),
			target
		);
	} else {
		mkdirSync(require("./path").dirname(target), { recursive: true });
		copyFileSync(source, target);
	}
};

const secondsOf = (/** @type {Date | number | string} */ time) => {
	const number = time instanceof Date ? time.getTime() / 1000 : Number(time);
	if (Number.isNaN(number)) {
		throw wrongType("time", ["Date", "Time in seconds"], time);
	}
	return number;
};

/**
 * @param {string} call the function of the system, whose first argument is a path or a descriptor
 * @param {string} name what is changed, as `CHANGE` calls it
 * @param {boolean} isOpen whether it takes a descriptor
 * @param {(args: unknown[]) => (string | number)[]} read makes the rest of the arguments
 * @returns {(first: unknown, ...rest: unknown[]) => void} calls it
 */
const changer =
	(call, name, isOpen, read) =>
	(first, ...rest) => {
		const target = isOpen ? descriptorOf(first) : pathOf(first);
		check(
			change(name, target, ...read(rest)),
			call,
			isOpen ? undefined : target
		);
	};

const both =
	(/** @type {string} */ call) =>
	(/** @type {unknown} */ from, /** @type {unknown} */ to) => {
		const names =
			call === "link"
				? [pathOf(from, "existingPath"), pathOf(to, "newPath")]
				: [pathOf(from, "oldPath"), pathOf(to, "newPath")];
		check(change(call, ...names), call, ...names);
	};

const asMode = (/** @type {unknown[]} */ [mode]) => [modeOf(mode, 0)];
const asTimes = (/** @type {unknown[]} */ [access, modification]) => [
	secondsOf(access),
	secondsOf(modification)
];
const asLength = (/** @type {unknown[]} */ [length = 0]) => [
	Math.max(0, length)
];
const asNothing = () => [];

const sync = {
	accessSync: changer("access", "access", false, ([mode]) => [modeOf(mode, 0)]),
	appendFileSync: writerOf(APPEND_FILE, "a"),
	chmodSync: changer("chmod", "chmod", false, asMode),
	chownSync: changer("chown", "chown", false, ([user, group]) => [user, group]),
	closeSync,
	copyFileSync,
	cpSync,
	fchmodSync: changer("fchmod", "fchmod", true, asMode),
	fdatasyncSync: changer("fdatasync", "fsync", true, asNothing),
	fstatSync(/** @type {unknown} */ descriptor, /** @type {object=} */ options) {
		if (options && options.bigint) {
			throw notSupported("fs.fstat with `bigint`");
		}
		const file = descriptorOf(descriptor);
		return new Stats(check(askList(STAT_DESCRIPTOR, `${file}`), "fstat"));
	},
	fsyncSync: changer("fsync", "fsync", true, asNothing),
	ftruncateSync: changer("ftruncate", "ftruncate", true, asLength),
	futimesSync: changer("futime", "futime", true, asTimes),
	linkSync: both("link"),
	lstatSync: statOf(STAT_LINK, "lstat"),
	mkdirSync,
	mkdtempSync,
	openSync,
	opendirSync(/** @type {unknown} */ path, /** @type {object=} */ options) {
		const name = pathOf(path);
		const { encoding, recursive } = options || {};
		if (!sync.statSync(name).isDirectory()) check(-20, "opendir", name);
		return new Dir(
			name,
			listDirectory(name, "", { encoding, recursive, withFileTypes: true })
		);
	},
	readFileSync,
	readSync,
	readdirSync,
	readlinkSync(/** @type {unknown} */ path, /** @type {unknown=} */ options) {
		const name = pathOf(path);
		return nameAs(
			check(askList(READ_LINK, name), "readlink", name)[0],
			options
		);
	},
	readvSync: several(readSync),
	realpathSync,
	renameSync: both("rename"),
	rmSync,
	rmdirSync,
	statSync: statOf(STAT, "stat"),
	symlinkSync(
		/** @type {unknown} */ target,
		/** @type {unknown} */ path,
		/** @type {string=} */ type = ""
	) {
		const to = pathOf(target, "target");
		const name = pathOf(path);
		check(change("symlink", to, name, type), "symlink", to, name);
	},
	truncateSync(/** @type {unknown} */ path, /** @type {number=} */ length) {
		const descriptor = openSync(path, "r+");
		try {
			sync.ftruncateSync(descriptor, length);
		} finally {
			closeSync(descriptor);
		}
	},
	unlinkSync,
	utimesSync: changer("utime", "utime", false, asTimes),
	writeFileSync: writerOf(WRITE_FILE, "w"),
	writeSync,
	writevSync: several(writeSync)
};

/**
 * @param {unknown} path any argument
 * @returns {boolean} whether something is there
 */
const existsSync = (path) => {
	try {
		return typeof askList(STAT, pathOf(path)) !== "number";
	} catch (_err) {
		return false;
	}
};

// The same, whose answer waits

/** @type {Record<string, Function>} */
const later = {};
/** @type {Record<string, Function>} */
const promises = {};
// Those that also give back the bytes they were given.
const GIVES_BYTES = new Set(["read", "readv", "write", "writev"]);
// Those a promise has only on the handle of an open file.
const ON_HANDLES = new Set([
	...GIVES_BYTES,
	"close",
	"fchmod",
	"fdatasync",
	"fstat",
	"fsync",
	"ftruncate",
	"futimes",
	"open"
]);
for (const key of Object.keys(sync)) {
	const name = key.slice(0, -4);
	const run = sync[key];
	later[name] = {
		[name](/** @type {unknown[]} */ ...args) {
			const callback = args.pop();
			checkFunction(callback, "cb");
			let error = null;
			let result;
			const { signal } = (args.length > 1 && args[args.length - 1]) || {};
			if (signal && signal.aborted) {
				error = require("./errors").abortError(signal.reason);
			} else {
				try {
					result = run(...args);
				} catch (err) {
					if (err.syscall === undefined) throw err;
					error = err;
				}
			}
			setImmediate(() => {
				if (error !== null) callback(error);
				else if (GIVES_BYTES.has(name)) callback(null, result, args[1]);
				else if (result === undefined) callback(null);
				else callback(null, result);
			});
		}
	}[name];
	if (!ON_HANDLES.has(name)) {
		promises[name] = {
			async [name](/** @type {unknown[]} */ ...args) {
				const { signal } = (args.length > 1 && args[args.length - 1]) || {};
				if (signal && signal.aborted) {
					throw require("./errors").abortError(signal.reason);
				}
				const files = args.map((item) =>
					item instanceof FileHandle ? item.fd : item
				);
				await undefined;
				return run(...files);
			}
		}[name];
	}
}
later.realpath.native = {
	native(/** @type {unknown[]} */ ...args) {
		const callback = args.pop();
		let error = null;
		let result;
		try {
			result = realpathSync.native(...args);
		} catch (err) {
			error = err;
		}
		setImmediate(() => {
			if (error === null) callback(null, result);
			else callback(error);
		});
	}
}.native;

/**
 * An open file, as `fs.promises.open` gives it.
 */
class FileHandle extends EventEmitter {
	/**
	 * @param {number} descriptor its number
	 */
	constructor(descriptor) {
		super();
		Object.defineProperty(this, "file", {
			value: { descriptor },
			enumerable: false
		});
	}

	get fd() {
		return this.file.descriptor;
	}

	async close() {
		if (this.fd === -1) return;
		const descriptor = this.fd;
		this.file.descriptor = -1;
		closeSync(descriptor);
		this.emit("close");
	}

	async read(...args) {
		const isObject =
			args[0] === undefined ||
			(!ArrayBuffer.isView(args[0]) && typeof args[0] === "object");
		const { buffer = Buffer.alloc(16384), ...rest } = isObject
			? args[0] || {}
			: { buffer: args[0] };
		return {
			bytesRead: readSync(
				this.fd,
				buffer,
				...(isObject ? [rest] : args.slice(1))
			),
			buffer
		};
	}

	async write(data, ...rest) {
		return { bytesWritten: writeSync(this.fd, data, ...rest), buffer: data };
	}

	async readv(buffers, position) {
		return { bytesRead: sync.readvSync(this.fd, buffers, position), buffers };
	}

	async writev(buffers, position) {
		return {
			bytesWritten: sync.writevSync(this.fd, buffers, position),
			buffers
		};
	}

	async readFile(options) {
		return readFileSync(this.fd, options);
	}

	async writeFile(data, options) {
		sync.writeFileSync(this.fd, data, options);
	}

	async appendFile(data, options) {
		sync.writeFileSync(this.fd, data, options);
	}

	async stat(options) {
		return sync.fstatSync(this.fd, options);
	}

	async sync() {
		sync.fsyncSync(this.fd);
	}

	async datasync() {
		sync.fdatasyncSync(this.fd);
	}

	async truncate(length) {
		sync.ftruncateSync(this.fd, length);
	}

	async chmod(mode) {
		sync.fchmodSync(this.fd, mode);
	}

	async utimes(access, modification) {
		sync.futimesSync(this.fd, access, modification);
	}

	createReadStream(options) {
		return createReadStream("", { ...options, fd: this });
	}

	createWriteStream(options) {
		return createWriteStream("", { ...options, fd: this });
	}

	[Symbol.asyncDispose]() {
		return this.close();
	}
}

promises.open = async function open(path, flags, mode) {
	return new FileHandle(openSync(path, flags, mode));
};
promises.constants = constants;

/**
 * A directory that is read item by item.
 */
class Dir {
	/**
	 * @param {string} path where it is
	 * @param {Dirent[]} items what is in it
	 */
	constructor(path, items) {
		Object.defineProperties(this, {
			rest: {
				value: { items, isClosed: false },
				enumerable: false
			},
			path: { value: path, enumerable: true }
		});
	}

	readSync() {
		if (this.rest.isClosed) {
			throw makeError(Error, "ERR_DIR_CLOSED", "Directory handle was closed");
		}
		return this.rest.items.shift() || null;
	}

	closeSync() {
		this.readSync();
		this.rest.isClosed = true;
	}

	read(callback) {
		if (callback === undefined) {
			return (async () => this.readSync())();
		}
		const item = this.readSync();
		setImmediate(() => {
			callback(null, item);
		});
		return undefined;
	}

	close(callback) {
		if (callback === undefined) {
			return (async () => {
				this.closeSync();
			})();
		}
		this.closeSync();
		setImmediate(() => {
			callback(null);
		});
		return undefined;
	}

	async *entries() {
		try {
			for (;;) {
				const item = this.readSync();
				if (item === null) return;
				yield item;
			}
		} finally {
			this.closeSync();
		}
	}

	[Symbol.asyncIterator]() {
		return this.entries();
	}
}

// Changes

class FSWatcher extends EventEmitter {
	/**
	 * @param {string} name a file or a directory
	 * @param {object} options what is asked of it
	 */
	constructor(name, options) {
		super();
		let id;
		try {
			id = askValue(
				WATCH,
				{ name, options: { recursive: !!options.recursive } },
				"watch",
				` '${name}'`
			);
		} catch (error) {
			throw Object.assign(error, { path: name, filename: name });
		}
		Object.defineProperty(this, "handle", { value: { id }, enumerable: false });
		follow(id, (kind, about) => {
			if (kind === "change") {
				const [event, file] = about;
				this.emit(
					"change",
					event,
					file === null ? null : nameAs(file, options)
				);
			} else if (kind === "error") {
				this.emit("error", errorFrom(about));
			} else if (kind === "close") {
				this.emit("close");
			}
		});
		if (options.persistent === false) this.unref();
	}

	close() {
		control(this.handle.id, "close");
	}

	ref() {
		control(this.handle.id, "refer", "1");
		return this;
	}

	unref() {
		control(this.handle.id, "refer", "0");
		return this;
	}
}

const watch = (
	/** @type {unknown} */ path,
	/** @type {unknown[]} */ ...rest
) => {
	const listener = rest.find((item) => typeof item === "function");
	const options = optionsOf(typeof rest[0] === "function" ? {} : rest[0]);
	const watcher = new FSWatcher(pathOf(path), options);
	if (listener !== undefined) watcher.on("change", listener);
	if (options.signal) {
		const stop = () => {
			watcher.close();
		};
		if (options.signal.aborted) stop();
		else options.signal.addEventListener("abort", stop, { once: true });
	}
	return watcher;
};

promises.watch = () => {
	throw notSupported("fs.promises.watch");
};

class StatWatcher extends EventEmitter {
	/**
	 * @param {string} name a file
	 * @param {number} interval how often it is asked for
	 * @param {boolean} isPersistent whether the program goes on for it
	 */
	constructor(name, interval, isPersistent) {
		super();
		const read = () =>
			sync.statSync(name, { throwIfNoEntry: false }) ||
			new Stats(Array.from({ length: 14 }, () => "0"));
		let previous = read();
		// As Node.js does, a file that is not there is told of at once.
		if (previous.nlink === 0) {
			setImmediate(() => {
				this.emit("change", previous, previous);
			});
		}
		const timer = setInterval(() => {
			const current = read();
			if (
				Object.keys(current).every(
					(key) => key === "atimeMs" || current[key] === previous[key]
				)
			) {
				return;
			}
			const before = previous;
			previous = current;
			this.emit("change", current, before);
		}, interval);
		if (!isPersistent) timer.unref();
		Object.defineProperty(this, "timer", { value: timer, enumerable: false });
	}

	stop() {
		clearInterval(this.timer);
		setImmediate(() => {
			this.emit("stop");
		});
	}

	ref() {
		this.timer.ref();
		return this;
	}

	unref() {
		this.timer.unref();
		return this;
	}
}

/** @type {Map<string, StatWatcher>} */
const watched = new Map();

const watchFile = (
	/** @type {unknown} */ path,
	/** @type {unknown[]} */ ...rest
) => {
	const name = require("./path").resolve(pathOf(path));

	const [options, listener] =
		typeof rest[0] === "function" ? [{}, rest[0]] : rest;
	checkFunction(listener, "listener");
	checkObject(options, "options");
	let watcher = watched.get(name);
	if (watcher === undefined) {
		const { interval = 5007, persistent = true } = options;
		watcher = new StatWatcher(name, interval, persistent);
		watched.set(name, watcher);
	}
	watcher.on("change", listener);
	return watcher;
};

const unwatchFile = (
	/** @type {unknown} */ path,
	/** @type {Function=} */ listener
) => {
	const name = require("./path").resolve(pathOf(path));

	const watcher = watched.get(name);
	if (watcher === undefined) return;
	if (listener === undefined) watcher.removeAllListeners("change");
	else watcher.removeListener("change", listener);
	if (watcher.listenerCount("change") > 0) return;
	watcher.stop();
	watched.delete(name);
};

const createReadStream = (
	/** @type {unknown} */ path,
	/** @type {unknown=} */ options
) => new fs.ReadStream(path, options);
const createWriteStream = (
	/** @type {unknown} */ path,
	/** @type {unknown=} */ options
) => new fs.WriteStream(path, options);

const fs = {
	...later,
	...sync,
	exists(
		/** @type {unknown} */ path,
		/** @type {(exists: boolean) => void} */ callback
	) {
		checkFunction(callback, "cb");
		const isThere = existsSync(path);
		setImmediate(() => {
			callback(isThere);
		});
	},
	existsSync,
	createReadStream,
	createWriteStream,
	watch,
	watchFile,
	unwatchFile,
	Dir,
	Dirent,
	Stats,
	F_OK: constants.F_OK,
	R_OK: constants.R_OK,
	W_OK: constants.W_OK,
	X_OK: constants.X_OK,
	constants
};
Object.defineProperty(fs, "promises", {
	value: promises,
	configurable: true,
	enumerable: true
});
const PROMISIFY = Symbol.for("nodejs.util.promisify.custom");
Object.defineProperty(fs.exists, PROMISIFY, {
	value: async (/** @type {unknown} */ path) => existsSync(path)
});
for (const name of ["read", "write"]) {
	const run = later[name];
	Object.defineProperty(run, PROMISIFY, {
		value: (/** @type {unknown[]} */ ...args) =>
			new Promise((resolve, reject) => {
				run(...args, (error, count, buffer) => {
					if (error) {
						reject(error);
					} else {
						resolve({
							[name === "read" ? "bytesRead" : "bytesWritten"]: count,
							buffer
						});
					}
				});
			})
	});
}

/**
 * Loads the streams when one is made: most programs that read files make none,
 * and are not even linked with them when they name none.
 * @param {string} name `ReadStream` or `WriteStream`
 * @returns {Function} the class
 */
const streamClass = (name) => {
	try {
		return require("./fs-streams")[name];
	} catch (error) {
		if (error.code !== "MODULE_NOT_FOUND") throw error;
		return function () {
			throw notSupported(`fs.${name} of a program that names none`);
		};
	}
};

for (const [name, own] of [
	["ReadStream", "ReadStream"],
	["WriteStream", "WriteStream"],
	["FileReadStream", "ReadStream"],
	["FileWriteStream", "WriteStream"]
]) {
	const define = (/** @type {unknown} */ value) => {
		Object.defineProperty(fs, name, {
			value,
			configurable: true,
			enumerable: true,
			writable: true
		});
		return value;
	};
	Object.defineProperty(fs, name, {
		get: () => define(streamClass(own)),
		set: define,
		configurable: true,
		enumerable: true
	});
}

module.exports = fs;
