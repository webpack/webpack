/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore comspec spawnfile spawnargs

/**
 * `child_process`, but for `fork` and the channel it gives the two processes.
 */

const { Buffer } = require("./buffer");
const {
	abortError,
	checkFunction,
	checkObject,
	checkString,
	invalidValue,
	makeError,
	notSupported,
	outOfRange,
	wrongType
} = require("./errors");
const EventEmitter = require("./events");
const { control, errorFrom, follow, streamOf } = require("./handles");
const process = require("./process");
const { nextTick } = require("./process");
const { Duplex } = require("./stream-duplex");
const { Readable } = require("./stream-readable");
const { checkSignal } = require("./stream-states");
const { Writable } = require("./stream-writable");
const {
	RUN_PROCESS,
	START_PROCESS,
	askValue,
	give,
	systemError,
	takeAnswer
} = require("./system");

const MOST = 1024 * 1024;
const PROMISIFY = Symbol.for("nodejs.util.promisify.custom");

/**
 * @param {unknown} signal the name or the number of a signal
 * @returns {string} its name
 */
const signalName = (signal) => {
	const { signals } = require("./os").constants;

	const name =
		typeof signal === "number"
			? Object.keys(signals).find((key) => signals[key] === signal)
			: `${signal}`.toUpperCase();
	if (name === undefined || signals[name] === undefined) {
		throw makeError(
			TypeError,
			"ERR_UNKNOWN_SIGNAL",
			`Unknown signal: ${signal}`
		);
	}
	return name;
};

const killSignalOf = (/** @type {unknown} */ signal) => {
	if (signal === undefined || signal === null) return undefined;
	if (typeof signal !== "string" && typeof signal !== "number") {
		throw wrongType("options.killSignal", ["string", "number"], signal);
	}
	return signalName(signal);
};

const checkLimits = (/** @type {object} */ { timeout, maxBuffer }) => {
	if (
		timeout !== undefined &&
		timeout !== null &&
		(!Number.isInteger(timeout) || timeout < 0)
	) {
		throw outOfRange("timeout", "an unsigned integer", timeout);
	}
	if (
		maxBuffer !== undefined &&
		maxBuffer !== null &&
		(typeof maxBuffer !== "number" || !(maxBuffer >= 0))
	) {
		throw outOfRange("options.maxBuffer", "a positive number", maxBuffer);
	}
};

const checkText = (/** @type {unknown} */ text, /** @type {string} */ name) => {
	if (typeof text === "string" && text.includes("\0")) {
		throw invalidValue(name, text, "must be a string without null bytes");
	}
};

/**
 * @param {unknown} stdio what the three streams are
 * @returns {(string | number)[]} it, as the host takes it
 */
const stdioOf = (stdio) => {
	const items = Array.isArray(stdio)
		? [...stdio]
		: Array.from({ length: 3 }, () => stdio || "pipe");
	while (items.length < 3) items.push(undefined);
	return items.map((item, i) => {
		if (item === undefined || item === null) return i < 3 ? "pipe" : "ignore";
		if (item === "ipc") {
			throw notSupported("child_process with an `ipc` channel");
		}
		if (item === "pipe" || item === "overlapped") return "pipe";
		if (item === "ignore" || item === "inherit") return item;
		if (typeof item === "number") return item;
		if (typeof item === "object" && typeof item.fd === "number") return item.fd;
		throw invalidValue("stdio", item);
	});
};

/**
 * What a process is started with.
 * @typedef {object} Start
 * @property {string} file what it runs
 * @property {string[]} args its arguments
 * @property {object} options what it was asked with
 * @property {object} request the options the host takes
 */

/**
 * @param {unknown} file what to run
 * @param {unknown} args its arguments, or the options
 * @param {unknown} rest the options
 * @returns {Start} what the process is started with
 */
const startOf = (file, args, rest) => {
	checkString(file, "file");
	checkText(file, "file");
	if (file === "") throw invalidValue("file", file, "cannot be empty");
	const isList = Array.isArray(args) || args === undefined || args === null;
	if (!isList && typeof args !== "object") {
		throw wrongType("args", "object", args);
	}
	const options = isList ? rest : args;
	if (options !== undefined) checkObject(options, "options");
	const own = { ...options };
	const list = Array.isArray(args) ? args.map((item) => `${item}`) : [];
	for (const [i, item] of list.entries()) checkText(item, `args[${i}]`);
	const { cwd, shell } = own;
	if (
		shell !== undefined &&
		shell !== null &&
		typeof shell !== "boolean" &&
		typeof shell !== "string"
	) {
		throw wrongType("options.shell", ["boolean", "string"], shell);
	}
	if (own.argv0 !== undefined && own.argv0 !== null) {
		checkString(own.argv0, "options.argv0");
	}
	checkLimits(own);
	let command = file;
	let isVerbatim = !!own.windowsVerbatimArguments;
	let parts = list;
	if (shell) {
		const line = [file, ...list].join(" ");
		if (process.platform === "win32") {
			command =
				typeof shell === "string" ? shell : process.env.comspec || "cmd.exe";
			const isUsual = /^(?:.*\\)?cmd(?:\.exe)?$/i.test(command);
			parts = isUsual ? ["/d", "/s", "/c", `"${line}"`] : ["-c", line];
			isVerbatim = isUsual;
		} else {
			command = typeof shell === "string" ? shell : "/bin/sh";
			parts = ["-c", line];
		}
	}
	/** @type {Record<string, string>} */
	const env = {};
	const given = own.env || process.env;

	for (const name in given) {
		if (given[name] !== undefined) env[name] = `${given[name]}`;
	}
	return {
		file: command,
		args: parts,
		options: own,
		request: {
			cwd:
				cwd !== null && typeof cwd === "object"
					? require("./url").fileURLToPath(cwd)
					: cwd === null
						? undefined
						: cwd,
			env,
			argv0: own.argv0 === null ? undefined : own.argv0,
			detached: !!own.detached,
			uid: own.uid,
			gid: own.gid,
			windowsHide: !!own.windowsHide,
			windowsVerbatimArguments: isVerbatim
		}
	};
};

/**
 * @param {number} place which of the process's streams
 * @param {string} id its handle's number
 * @param {() => void} onClose what runs once it is closed
 * @returns {object} the stream
 */
const childStream = (place, id, onClose) => {
	const stream = new (place === 0 ? Writable : place < 3 ? Readable : Duplex)({
		// As a socket has it.
		decodeStrings: true,
		allowHalfOpen: false
	});
	const own = streamOf(stream, id);
	Object.assign(stream, {
		_read: own.read,
		_write: (chunk, _encoding, callback) => {
			own.write(chunk, callback);
		},
		_final: own.end,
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
	const other = place === 0 ? ["_read"] : place < 3 ? ["_write", "_final"] : [];
	for (const name of other) delete stream[name];
	follow(id, (kind, about, bytes) => {
		own.handle(kind, about, bytes);
		// One that only reads has no more to say then.
		if (kind === "close" && place === 0) stream.destroy();
	});
	stream.on("close", onClose);
	return stream;
};

/**
 * A process that was started.
 */
function ChildProcess() {
	Reflect.apply(EventEmitter, this, []);
	this._closesNeeded = 1;
	this._closesGot = 0;
	this.connected = false;
	this.signalCode = null;
	this.exitCode = null;
	this.killed = false;
	this.spawnfile = null;
}
Object.setPrototypeOf(ChildProcess.prototype, EventEmitter.prototype);
Object.setPrototypeOf(ChildProcess, EventEmitter);

const HANDLE = Symbol("handle");

const closeMaybe = (/** @type {ChildProcess} */ child) => {
	child._closesGot++;
	if (child._closesGot === child._closesNeeded) {
		child.emit("close", child.exitCode, child.signalCode);
	}
};

/**
 * @param {ChildProcess} child a process
 * @param {number | null} code what it exited with
 * @param {string | null} signal what stopped it
 * @param {Error | null} error why it never ran
 * @returns {void}
 */
const exit = (child, code, signal, error) => {
	if (signal) child.signalCode = signal;
	else child.exitCode = code;
	if (child.stdin) child.stdin.destroy();
	child[HANDLE] = "";
	if (error === null) child.emit("exit", child.exitCode, child.signalCode);
	else child.emit("error", error);
	nextTick(() => {
		// What nobody reads would never close.
		for (const stream of child.stdio) {
			if (stream && stream.readable) stream.resume();
		}
	});
	closeMaybe(child);
};

const childMethods = {
	spawn(start) {
		const { file, args, options, request } = start;
		const stdio = stdioOf(options.stdio);
		this.spawnfile = file;
		this.spawnargs = [
			typeof options.argv0 === "string" ? options.argv0 : file,
			...args
		];
		const { id, pid, streams } = askValue(
			START_PROCESS,
			{ file, args, options: { ...request, stdio } },
			"child_process.spawn"
		);
		this[HANDLE] = id;
		this.pid = pid;
		const isRunning = pid !== undefined;
		this.stdio = streams.map((stream, i) => {
			if (stream === null) return null;
			if (i > 0 && isRunning) this._closesNeeded++;
			return childStream(i, stream, () => {
				if (i > 0 && isRunning) closeMaybe(this);
			});
		});
		[this.stdin, this.stdout, this.stderr] = this.stdio;
		follow(id, (kind, about) => {
			if (kind === "exit") {
				const [code, signal] = about;
				exit(this, code, signal, null);
			} else if (kind === "error") {
				exit(this, about.errno, null, errorFrom(about));
			}
		});
		if (isRunning) {
			nextTick(() => {
				this.emit("spawn");
			});
		}
	},
	kill(signal) {
		const name =
			signal === 0
				? "0"
				: signalName(signal === undefined ? "SIGTERM" : signal);
		if (!this[HANDLE]) return false;
		const answer = control(this[HANDLE], "kill", name);
		if (typeof answer === "number" || answer[0] !== 49) return false;
		this.killed = true;
		return true;
	},
	ref() {
		control(this[HANDLE], "refer", "1");
	},
	unref() {
		control(this[HANDLE], "refer", "0");
	},
	[Symbol.dispose]() {
		if (!this.killed) this.kill();
	}
};
for (const name of Reflect.ownKeys(childMethods)) {
	ChildProcess.prototype[name] = childMethods[name];
}

const spawn = (
	/** @type {unknown} */ file,
	/** @type {unknown=} */ args,
	/** @type {unknown=} */ rest
) => {
	const start = startOf(file, args, rest);
	const { signal, timeout } = start.options;
	checkSignal(signal, "options.signal");
	const killSignal = killSignalOf(start.options.killSignal);
	const child = new ChildProcess();
	child.spawn(start);
	if (timeout > 0) {
		const timer = setTimeout(() => {
			child.kill(killSignal);
		}, timeout);
		child.once("exit", () => {
			clearTimeout(timer);
		});
	}
	if (signal) {
		const stop = () => {
			if (child.kill(killSignal)) {
				child.emit("error", abortError(signal.reason));
			}
		};
		if (signal.aborted) {
			nextTick(stop);
		} else {
			signal.addEventListener("abort", stop, { once: true });
			child.once("exit", () => {
				signal.removeEventListener("abort", stop);
			});
		}
	}
	return child;
};

/**
 * Runs a process to its end.
 * @param {unknown} file what to run
 * @param {unknown=} args its arguments, or the options
 * @param {unknown=} rest the options
 * @returns {object} how it ended and what it wrote
 */
const spawnSync = (file, args, rest) => {
	const start = startOf(file, args, rest);
	const {
		encoding,
		input,
		maxBuffer = MOST,
		stdio = "pipe",
		timeout
	} = start.options;
	const hasInput = input !== undefined && input !== null && input !== "";
	if (hasInput && typeof input !== "string" && !ArrayBuffer.isView(input)) {
		throw wrongType(
			"options.stdio[0]",
			["Buffer", "TypedArray", "DataView", "string"],
			input
		);
	}
	const bytes = !hasInput
		? new Uint8Array(0)
		: typeof input === "string"
			? Buffer.from(input, Buffer.isEncoding(encoding) ? encoding : undefined)
			: new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
	const own = stdioOf(stdio);
	if (hasInput) own[0] = "pipe";
	const length = give(
		RUN_PROCESS,
		JSON.stringify({
			file: start.file,
			args: start.args,
			hasInput,
			options: {
				...start.request,
				stdio: own,
				// JSON has no `Infinity`.
				maxBuffer: maxBuffer === Infinity ? Number.MAX_SAFE_INTEGER : maxBuffer,
				timeout,
				killSignal: killSignalOf(start.options.killSignal)
			}
		}),
		bytes
	);
	if (length < 0) throw systemError(length, "child_process.spawnSync");
	const answer = Buffer.from(takeAnswer(length).buffer);
	const end = answer.indexOf(10);
	const { pid, status, signal, error, lengths } = JSON.parse(
		answer.toString("utf8", 0, end)
	);
	let at = end + 1;
	const output = lengths.map((/** @type {number} */ count) => {
		if (count === -1) return null;
		const part = answer.subarray(at, (at += count));
		return encoding && encoding !== "buffer"
			? part.toString(encoding)
			: Buffer.from(part);
	});
	const result = {
		status,
		signal,
		output: error && lengths.length === 0 ? null : output,
		pid,
		stdout: output[1],
		stderr: output[2]
	};
	if (error) result.error = errorFrom(error);
	return result;
};

/**
 * @param {object} result how a process ended
 * @param {string} command what was run
 * @returns {void}
 */
const checkResult = (result, command) => {
	if (!result.error && result.status === 0) return;
	const { stderr } = result;
	const error =
		result.error ||
		new Error(
			`Command failed: ${command}${stderr && stderr.length > 0 ? `\n${stderr}` : ""}`
		);
	throw Object.assign(error, result);
};

/**
 * @param {unknown} args the arguments, the options or the callback
 * @param {unknown} options the options or the callback
 * @param {unknown} callback the callback
 * @returns {{ args: string[], options: object, callback: Function | undefined }} each in its place
 */
const execArguments = (args, options, callback) => {
	const rest = Array.isArray(args)
		? [options, callback]
		: [args, options, callback];
	while (rest.length > 1 && (rest[0] === undefined || rest[0] === null)) {
		rest.shift();
	}
	const told = rest.find((item) => typeof item === "function");
	const given = typeof rest[0] === "function" ? undefined : rest[0];
	if (given !== undefined && given !== null) checkObject(given, "options");
	return {
		args: Array.isArray(args) ? [...args] : [],
		options: given || {},
		callback: told
	};
};

const execFileSync = (
	/** @type {string} */ file,
	/** @type {unknown=} */ given,
	/** @type {unknown=} */ rest
) => {
	const { args, options } = execArguments(given, rest, undefined);
	const result = spawnSync(file, args, options);
	if (!options.stdio && result.stderr) process.stderr.write(result.stderr);
	checkResult(result, [options.argv0 || file, ...args].join(" "));
	return result.stdout;
};

const execSync = (
	/** @type {string} */ command,
	/** @type {object=} */ options
) => {
	checkString(command, "command");
	const own = {
		...options,
		shell: options && typeof options.shell === "string" ? options.shell : true
	};
	const result = spawnSync(command, own);
	if (!own.stdio && result.stderr) process.stderr.write(result.stderr);
	checkResult(result, command);
	return result.stdout;
};

/**
 * Collects what a stream of a process gives.
 * @param {Readable} stream the stream
 * @param {string} name what it is called
 * @param {string | null} encoding how it is read, `null` for bytes
 * @param {number} most how much it may give
 * @param {(error: Error) => void} onMore what runs once that is not enough
 * @returns {() => string | Buffer} gives what came
 */
const collect = (stream, name, encoding, most, onMore) => {
	/** @type {(string | Buffer)[]} */
	const parts = [];
	let length = 0;
	if (encoding !== null) stream.setEncoding(encoding);
	stream.on("data", (chunk) => {
		const size =
			typeof chunk === "string"
				? Buffer.byteLength(chunk, stream.readableEncoding)
				: chunk.length;
		length += size;
		if (length <= most) {
			parts.push(chunk);
			return;
		}
		parts.push(chunk.slice(0, most - (length - size)));
		onMore(
			makeError(
				RangeError,
				"ERR_CHILD_PROCESS_STDIO_MAXBUFFER",
				`${name} maxBuffer length exceeded`
			)
		);
	});
	return () =>
		encoding !== null || stream.readableEncoding
			? parts.join("")
			: Buffer.concat(parts);
};

const execFile = (
	/** @type {string} */ file,
	/** @type {unknown=} */ given,
	/** @type {unknown=} */ rest,
	/** @type {unknown=} */ last
) => {
	const { args, options, callback } = execArguments(given, rest, last);
	const {
		encoding: asked = "utf8",
		killSignal = "SIGTERM",
		maxBuffer = MOST,
		timeout = 0
	} = options;
	const signal = killSignalOf(killSignal);
	checkLimits({ timeout, maxBuffer });
	const child = spawn(file, args, {
		cwd: options.cwd,
		env: options.env,
		gid: options.gid,
		shell: options.shell,
		signal: options.signal,
		uid: options.uid,
		windowsHide: !!options.windowsHide,
		windowsVerbatimArguments: !!options.windowsVerbatimArguments
	});
	const encoding =
		asked !== "buffer" && Buffer.isEncoding(asked) ? asked : null;
	/** @type {Error | null} */
	let failure = null;
	let isStopped = false;
	let hasExited = false;
	/** @type {object | undefined} */
	let timer;
	const stop = () => {
		child.stdout.destroy();
		child.stderr.destroy();
		isStopped = true;
		child.kill(signal);
	};
	const onMore = (/** @type {Error} */ error) => {
		failure = error;
		stop();
	};
	const outputs = ["stdout", "stderr"].map((name) =>
		collect(child[name], name, encoding, maxBuffer, onMore)
	);
	const finish = (
		/** @type {number | null} */ code,
		/** @type {string | null} */ stopped
	) => {
		if (hasExited) return;
		hasExited = true;
		if (timer !== undefined) clearTimeout(timer);
		if (callback === undefined) return;
		const [stdout, stderr] = outputs.map((read) => read());
		if (failure === null && code === 0 && stopped === null) {
			callback(null, stdout, stderr);
			return;
		}
		const command = [file, ...args].join(" ");
		if (failure === null) {
			failure = Object.assign(
				new Error(`Command failed: ${command}\n${stderr}`),
				{ code, killed: child.killed || isStopped, signal: stopped }
			);
		}
		failure.cmd = command;
		callback(failure, stdout, stderr);
	};
	if (timeout > 0) timer = setTimeout(stop, timeout);
	child.on("close", finish);
	child.on("error", (error) => {
		failure = error;
		child.stdout.destroy();
		child.stderr.destroy();
		finish(null, null);
	});
	return child;
};

const exec = (
	/** @type {string} */ command,
	/** @type {unknown=} */ given,
	/** @type {unknown=} */ last
) => {
	const options = typeof given === "function" ? {} : { ...given };
	const callback = typeof given === "function" ? given : last;
	if (callback !== undefined && callback !== null) {
		checkFunction(callback, "callback");
	}
	return execFile(
		command,
		{
			...options,
			shell: typeof options.shell === "string" ? options.shell : true
		},
		callback
	);
};

for (const run of [exec, execFile]) {
	Object.defineProperty(run, PROMISIFY, {
		value: (/** @type {unknown[]} */ ...args) => {
			/** @type {object | undefined} */
			let child;
			const promise = new Promise((resolve, reject) => {
				child = run(...args, (error, stdout, stderr) => {
					if (error === null) {
						resolve({ stdout, stderr });
					} else {
						error.stdout = stdout;
						error.stderr = stderr;
						reject(error);
					}
				});
			});
			promise.child = child;
			return promise;
		}
	});
}

module.exports = {
	ChildProcess,
	exec,
	execFile,
	execFileSync,
	execSync,
	fork: () => {
		throw notSupported("child_process.fork");
	},
	spawn,
	spawnSync
};
