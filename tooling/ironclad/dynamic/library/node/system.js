/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the modules here ask of the system, through the host: `host.js` on
 * Node.js, `native/host.c` in a native program. Names and lists cross as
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

const STANDARD_OUTPUT = 1;
const STANDARD_ERROR = 2;
const WRITE_FILE = 3;
const APPEND_FILE = 4;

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
	if (length < 0) return length;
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
	ENVIRONMENT,
	IS_TERMINAL,
	PLATFORM,
	RANDOM_BYTES,
	READ_DIRECTORY,
	READ_FILE,
	REAL_PATH,
	STANDARD_ERROR,
	STANDARD_OUTPUT,
	STAT,
	WORKING_DIRECTORY,
	WRITE_FILE,
	ask,
	askList,
	encode,
	give
};
