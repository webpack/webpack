/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `process.stdin`, a file of its own: a program that never names it is not
 * linked with the streams it needs.
 */

const { control, follow, streamOf } = require("./handles");
const { Readable } = require("./stream-readable");
const {
	IS_TERMINAL,
	OPEN_INPUT,
	READ,
	ask,
	askList,
	askValue,
	systemError
} = require("./system");

const isTerminal = askList(IS_TERMINAL, "0")[0] === "1";
const stdin = new Readable({ highWaterMark: 65536 });
stdin.fd = 0;
if (isTerminal) stdin.isTTY = true;

/**
 * Reads the input as the host tells of it.
 * @param {string} id the number of its handle
 * @returns {void}
 */
const readEvents = (id) => {
	const own = streamOf(stdin, id);
	follow(id, own.handle);
	let isReading = false;
	Object.assign(stdin, {
		_read() {
			// The host reads nothing before that is asked for.
			if (!isReading) control(id, "resume");
			isReading = true;
			own.read();
		},
		_destroy(error, callback) {
			control(id, "close");
			callback(error);
		},
		ref() {
			control(id, "refer", "1");
			return this;
		},
		unref() {
			control(id, "refer", "0");
			return this;
		}
	});
	if (isTerminal) {
		stdin.isRaw = false;
		stdin.setRawMode = (/** @type {boolean} */ isRaw) => {
			control(id, "set", JSON.stringify(["setRawMode", isRaw]));
			stdin.isRaw = isRaw;
			return stdin;
		};
	}
	// The program goes on for its input only while it reads it.
	stdin.on("pause", () => {
		isReading = false;
		control(id, "pause");
	});
};

/**
 * Waits for the input itself, where the host tells of nothing.
 * @returns {void}
 */
const readBlocking = () => {
	stdin._read = () => {
		setImmediate(() => {
			const bytes = ask(READ, "0\x0065536\0");
			if (typeof bytes === "number") {
				stdin.destroy(systemError(bytes, "read"));
			} else {
				stdin.push(bytes.length === 0 ? null : bytes);
			}
		});
	};
};

try {
	readEvents(askValue(OPEN_INPUT, "", "process.stdin"));
} catch (error) {
	if (error.code !== "ENOSYS") throw error;
	readBlocking();
}

module.exports = stdin;
