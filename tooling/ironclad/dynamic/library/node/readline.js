/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `readline`: the lines of a stream, and what moves the cursor of a terminal.
 * A line is edited by the terminal itself, not here.
 */

const {
	abortError,
	checkFunction,
	checkString,
	invalidValue,
	makeError,
	notSupported
} = require("./errors");
const EventEmitter = require("./events");
const { nextTick } = require("./process");
const { StringDecoder } = require("./string_decoder");

const LINE_END = /\r\n|[\n\r\u2028\u2029]/g;
const LINES = Symbol("kLineObjectStream");
const STATE = Symbol("kState");

/**
 * @this {Interface}
 * @param {object} input what is read, or the options
 * @param {object=} output where the prompt goes
 * @param {Function=} completer what completes a line, for a terminal alone
 * @param {boolean=} terminal whether lines are edited here
 * @returns {Interface | undefined} an interface, when it is called without `new`
 */
function Interface(input, output, completer, terminal) {
	if (!(this instanceof Interface)) {
		return new Interface(input, output, completer, terminal);
	}
	Reflect.apply(EventEmitter, this, []);
	const options =
		input && input.input ? input : { input, output, completer, terminal };
	if (options.terminal === true) {
		throw notSupported("readline.createInterface with `terminal`");
	}
	if (
		options.completer !== undefined &&
		typeof options.completer !== "function"
	) {
		throw invalidValue("completer", options.completer);
	}
	const { crlfDelay, prompt = "> ", signal } = options;
	this.line = "";
	this.input = options.input;
	this.output = options.output;
	this.history = options.history || [];
	this.crlfDelay = crlfDelay ? Math.max(100, crlfDelay) : 100;
	this.completer = options.completer;
	this.terminal = false;
	this.closed = false;
	this.paused = false;
	this[STATE] = {
		prompt,
		oldPrompt: prompt,
		rest: "",
		returnAt: 0,
		decoder: new StringDecoder("utf8"),
		answer: null
	};
	this[LINES] = undefined;
	const onData = (/** @type {unknown} */ data) => {
		this._read(data);
	};
	const onError = (/** @type {Error} */ error) => {
		this.emit("error", error);
	};
	const onEnd = () => {
		const { rest } = this[STATE];
		if (rest !== "") this.emit("line", rest);
		this.close();
	};
	const listeners = [
		["error", onError],
		["data", onData],
		["end", onEnd]
	];
	for (const [event, run] of listeners) this.input.on(event, run);
	this.once("close", () => {
		for (const [event, run] of listeners) this.input.removeListener(event, run);
	});
	if (signal) {
		const stop = () => {
			this.close();
		};
		if (signal.aborted) {
			nextTick(stop);
		} else {
			signal.addEventListener("abort", stop, { once: true });
			this.once("close", () => {
				signal.removeEventListener("abort", stop);
			});
		}
	}
	this.input.resume();
}
Object.setPrototypeOf(Interface.prototype, EventEmitter.prototype);
Object.setPrototypeOf(Interface, EventEmitter);

const methods = {
	setPrompt(prompt) {
		this[STATE].prompt = prompt;
	},
	getPrompt() {
		return this[STATE].prompt;
	},
	prompt() {
		if (this.paused) this.resume();
		const { prompt } = this[STATE];
		checkString(prompt, "stringToWrite");
		if (this.output) this.output.write(prompt);
	},
	question(query, options, callback) {
		const told = typeof options === "function" ? options : callback;
		const { signal } =
			options !== null && typeof options === "object" ? options : {};
		if (signal && signal.aborted) return;
		if (typeof told !== "function") return;
		if (this.closed) {
			throw makeError(Error, "ERR_USE_AFTER_CLOSE", "readline was closed");
		}
		const state = this[STATE];
		if (state.answer !== null) {
			this.prompt();
			return;
		}
		state.oldPrompt = state.prompt;
		state.prompt = query;
		const stop = () => {
			state.answer = null;
			state.prompt = state.oldPrompt;
		};
		state.answer = (/** @type {string} */ line) => {
			if (signal) signal.removeEventListener("abort", stop);
			told(line);
		};
		if (signal) signal.addEventListener("abort", stop, { once: true });
		this.prompt();
	},
	_line(line) {
		const state = this[STATE];
		if (state.answer === null) {
			this.emit("line", line);
			return;
		}
		const { answer } = state;
		state.answer = null;
		state.prompt = state.oldPrompt;
		answer(line);
	},
	_read(data) {
		if (data === undefined) return;
		const state = this[STATE];
		let text = state.decoder.write(data);
		if (
			state.returnAt !== 0 &&
			runtime.now() - state.returnAt <= this.crlfDelay
		) {
			// The other half of the end of the line before.
			if (text[0] === "\n") text = text.slice(1);
			state.returnAt = 0;
		}
		const lines = (state.rest + text).split(LINE_END);
		if (lines.length > 1) {
			state.returnAt = text.endsWith("\r") ? runtime.now() : 0;
		}
		state.rest = lines.pop();
		for (const line of lines) this._line(line);
	},
	write(data) {
		if (this.paused) this.resume();
		this._read(data);
	},
	pause() {
		if (this.paused) return this;
		this.input.pause();
		this.paused = true;
		this.emit("pause");
		return this;
	},
	resume() {
		if (!this.paused) return this;
		this.input.resume();
		this.paused = false;
		this.emit("resume");
		return this;
	},
	close() {
		if (this.closed) return;
		this.pause();
		this.closed = true;
		this.emit("close");
	},
	getCursorPos: () => ({ rows: 0, cols: 0 }),
	[Symbol.dispose]() {
		this.close();
	},
	[Symbol.asyncIterator]() {
		if (this[LINES] === undefined) {
			this[LINES] = EventEmitter.on(this, "line", {
				close: ["close"],
				isFirstAlone: true
			});
		}
		return this[LINES];
	}
};
for (const name of Reflect.ownKeys(methods)) {
	Interface.prototype[name] = methods[name];
}

/**
 * @param {Interface} own an interface
 * @param {string} query what is asked
 * @param {{ signal?: AbortSignal }=} options what gives it up
 * @returns {Promise<string>} the next line
 */
const ask = (own, query, options) => {
	const { signal } = options || {};
	if (signal && signal.aborted) {
		return Promise.reject(abortError(signal.reason));
	}
	return new Promise((resolve, reject) => {
		const stop = () => {
			reject(abortError(signal.reason));
		};
		if (signal) signal.addEventListener("abort", stop, { once: true });
		methods.question.call(own, query, options, (line) => {
			if (signal) signal.removeEventListener("abort", stop);
			resolve(line);
		});
	});
};
Object.defineProperty(
	Interface.prototype.question,
	Symbol.for("nodejs.util.promisify.custom"),
	{
		value(/** @type {string} */ query, /** @type {object=} */ options) {
			return ask(this, query, options);
		}
	}
);

/**
 * `readline/promises`' own, whose questions are promises.
 */
class PromisesInterface extends Interface {
	question(query, options) {
		return ask(this, query, options);
	}
}

const ESCAPE = "\u001B[";

/**
 * @param {object | null | undefined} stream a terminal
 * @param {string} text what is written to it, `""` for nothing
 * @param {Function | undefined} callback what is told
 * @returns {boolean} whether more may be written at once
 */
const write = (stream, text, callback) => {
	if (callback !== undefined) checkFunction(callback, "callback");
	if (stream === null || stream === undefined || text === "") {
		if (callback !== undefined) nextTick(callback, null);
		return true;
	}
	return stream.write(text, callback);
};

const createInterface = (
	/** @type {object} */ input,
	/** @type {object=} */ output,
	/** @type {Function=} */ completer,
	/** @type {boolean=} */ terminal
) => new Interface(input, output, completer, terminal);

module.exports = {
	Interface,
	clearLine: (stream, direction, callback) =>
		write(
			stream,
			`${ESCAPE}${direction < 0 ? 1 : direction > 0 ? 0 : 2}K`,
			callback
		),
	clearScreenDown: (stream, callback) => write(stream, `${ESCAPE}0J`, callback),
	createInterface,
	cursorTo(stream, x, y, callback) {
		const told = typeof y === "function" ? y : callback;
		const row = typeof y === "number" ? y : undefined;
		if (Number.isNaN(x)) throw invalidValue("x", x);
		if (Number.isNaN(y)) throw invalidValue("y", y);
		if (typeof x !== "number" && row !== undefined) {
			throw makeError(
				TypeError,
				"ERR_INVALID_CURSOR_POS",
				"Cannot set cursor row without setting its column"
			);
		}
		return write(
			stream,
			typeof x !== "number"
				? ""
				: row === undefined
					? `${ESCAPE}${x + 1}G`
					: `${ESCAPE}${row + 1};${x + 1}H`,
			told
		);
	},
	moveCursor(stream, x, y, callback) {
		const across = x < 0 ? `${ESCAPE}${-x}D` : x > 0 ? `${ESCAPE}${x}C` : "";
		const down = y < 0 ? `${ESCAPE}${-y}A` : y > 0 ? `${ESCAPE}${y}B` : "";
		return write(stream, across + down, callback);
	},
	promises: {
		Interface: PromisesInterface,
		createInterface: (input, output, completer, terminal) =>
			new PromisesInterface(input, output, completer, terminal)
	}
};
