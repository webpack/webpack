/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the modules here ask of the system, through the host: `systems.js` on
 * Node.js, `native/system.c` in a native program. Names and lists cross as
 * UTF-8, each item of a list ended by a zero.
 */

const READ_FILE = 0;
const READ_DIRECTORY = 1;
const STAT = 2;
const ENVIRONMENT = 3;
const ARGUMENTS = 4;
const WORKING_DIRECTORY = 5;
const PLATFORM = 6;
const IS_TERMINAL = 7;
const RANDOM_BYTES = 8;
const REAL_PATH = 9;
const STAT_LINK = 10;
const READ_LINK = 11;
// What changes something, named first, and answers nothing.
const CHANGE = 12;
const MAKE_TEMPORARY = 13;
const OPEN = 14;
const READ = 15;
const STAT_DESCRIPTOR = 16;
const ERROR_NAME = 17;
// These answer with JSON.
const FACT = 18;
const NEXT_EVENT = 19;
const START_PROCESS = 20;
const CONNECT = 21;
const LISTEN = 22;
const LOOK_UP = 23;
const WATCH = 24;
const OPEN_INPUT = 25;
const CONTROL = 26;
const AWAIT_END = 27;

const STANDARD_OUTPUT = 1;
const STANDARD_ERROR = 2;
const WRITE_FILE = 3;
const APPEND_FILE = 4;
const WRITE_DESCRIPTOR = 5;
const RUN_PROCESS = 6;
const WRITE_HANDLE = 7;

/**
 * @param {string} text a text
 * @returns {Uint8Array} it as UTF-8
 */
const encode = (text) => {
	const bytes = new Uint8Array(runtime.utf8Length(text));
	runtime.writeUtf8(text, bytes, 0, bytes.length);
	return bytes;
};

/**
 * @param {number} what one of the numbers above
 * @param {string} name what it is about
 * @returns {Uint8Array | number} the answer, below `0` the number of an error
 */
const ask = (what, name) => {
	const bytes = encode(name);
	const length = runtime.ask(what, runtime.viewBytes(bytes), bytes.length);
	return length < 0 ? length : takeAnswer(length);
};

/**
 * @param {number} length how long the answer is
 * @returns {Uint8Array} it
 */
const takeAnswer = (length) => {
	const answer = new Uint8Array(length);
	runtime.takeAnswer(runtime.viewBytes(answer));
	return answer;
};

/**
 * @param {number} what one of the numbers above
 * @param {string} name what it is about
 * @returns {string[] | number} the answer's items, below `0` the number of an error
 */
const askList = (what, name) => {
	const answer = ask(what, name);
	if (typeof answer === "number") return answer;
	const text = runtime.readUtf8(answer, 0, answer.length, false);
	const items = text.split("\0");
	items.length--;
	return items;
};

/**
 * @param {number} what one of those that answer with JSON
 * @param {unknown} about what it is about
 * @param {string} name what fails when the host has none of it
 * @param {string=} target what it is about, as the message says it
 * @returns {EXPECTED_ANY} the answer; an error of the system is thrown
 */
const askValue = (what, about, name, target = "") => {
	const answer = ask(
		what,
		typeof about === "string" ? about : JSON.stringify(about)
	);
	if (typeof answer === "number") throw systemError(answer, name, target);
	return answer.length === 0
		? undefined
		: JSON.parse(runtime.readUtf8(answer, 0, answer.length, false));
};

// What a native program and Node.js number alike on every system this runs on.
/** @type {Record<number, [string, string]>} */
const ERRORS = {
	1: ["EPERM", "operation not permitted"],
	2: ["ENOENT", "no such file or directory"],
	5: ["EIO", "i/o error"],
	9: ["EBADF", "bad file descriptor"],
	13: ["EACCES", "permission denied"],
	17: ["EEXIST", "file already exists"],
	18: ["EXDEV", "cross-device link not permitted"],
	20: ["ENOTDIR", "not a directory"],
	21: ["EISDIR", "illegal operation on a directory"],
	22: ["EINVAL", "invalid argument"],
	24: ["EMFILE", "too many open files"],
	28: ["ENOSPC", "no space left on device"],
	30: ["EROFS", "read-only file system"]
};

/**
 * @param {number} answer the number of an error, below `0`
 * @param {string} call what was asked of the system
 * @param {string=} target what it was about, as the message says it
 * @returns {Error} the error, as Node.js words it
 */
const systemError = (answer, call, target = "") => {
	const [code, message] = ERRORS[-answer] || askList(ERROR_NAME, `${answer}`);
	const error = new Error(
		code === "ENOSYS"
			? `${call}: the host of this program does not have this part of Node.js`
			: `${code}: ${message}, ${call}${target}`
	);
	error.errno = answer;
	error.code = code;
	error.syscall = call;
	return error;
};

/**
 * @param {number} what where the bytes go
 * @param {string} name the file's name, when it is one
 * @param {Uint8Array} bytes them
 * @returns {number} below `0` the number of an error
 */
const give = (what, name, bytes) => {
	const file = encode(name);
	return runtime.give(
		what,
		runtime.viewBytes(file),
		file.length,
		runtime.viewBytes(bytes),
		bytes.length
	);
};

module.exports = {
	APPEND_FILE,
	ARGUMENTS,
	AWAIT_END,
	CHANGE,
	CONNECT,
	CONTROL,
	ENVIRONMENT,
	FACT,
	IS_TERMINAL,
	LISTEN,
	LOOK_UP,
	MAKE_TEMPORARY,
	NEXT_EVENT,
	OPEN,
	OPEN_INPUT,
	PLATFORM,
	RANDOM_BYTES,
	READ,
	READ_DIRECTORY,
	READ_FILE,
	READ_LINK,
	REAL_PATH,
	RUN_PROCESS,
	STANDARD_ERROR,
	STANDARD_OUTPUT,
	START_PROCESS,
	STAT,
	STAT_DESCRIPTOR,
	STAT_LINK,
	WATCH,
	WORKING_DIRECTORY,
	WRITE_DESCRIPTOR,
	WRITE_FILE,
	WRITE_HANDLE,
	ask,
	askList,
	askValue,
	encode,
	give,
	systemError,
	takeAnswer
};
