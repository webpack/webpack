/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `process`, what a program sees of itself: its arguments, its environment as
 * the host gives it, its input, its outputs and `nextTick`.
 */

const { checkFunction, notSupported } = require("./errors");
const EventEmitter = require("./events");
const {
	ARGUMENTS,
	AWAIT_END,
	CHANGE,
	ENVIRONMENT,
	FACT,
	IS_TERMINAL,
	PLATFORM,
	STANDARD_ERROR,
	STANDARD_OUTPUT,
	WORKING_DIRECTORY,
	ask,
	askList,
	askValue,
	encode,
	give,
	systemError
} = require("./system");

const VERSION = "22.12.0";

/** @type {Record<string, string>} */
const env = {};
for (const item of askList(ENVIRONMENT, "")) {
	const at = item.indexOf("=", 1);
	Object.defineProperty(env, item.slice(0, at), {
		value: item.slice(at + 1),
		configurable: true,
		enumerable: true,
		writable: true
	});
}

const argv = askList(ARGUMENTS, "");
const [platform, arch, id] = askList(PLATFORM, "");
const started = Date.now();

/** @type {{ callback: Function, args: unknown[], context: unknown }[]} */
let ticks = [];

/**
 * Runs what `nextTick` was given, and what that gives it in turn.
 * @returns {void}
 */
const runTicks = () => {
	while (ticks.length > 0) {
		const running = ticks;
		ticks = [];
		for (let i = 0; i < running.length; i++) {
			const { callback, args, context } = running[i];
			runtime.ASYNC_CONTEXT(context);
			try {
				callback(...args);
			} catch (error) {
				// Those after the one that threw still run, later.
				ticks = [...running.slice(i + 1), ...ticks];
				runtime.ASYNC_CONTEXT(undefined);
				throw error;
			}
		}
		runtime.ASYNC_CONTEXT(undefined);
	}
};

// Before the jobs of promises, and again after those that asked for more.
const runJobs = runtime.RUN_JOBS();
// Whether that is what runs: not yet while a job is what loaded this file.
let isRunning = false;
runtime.RUN_JOBS((value) => {
	isRunning = true;
	do {
		runTicks();
		runJobs(value);
	} while (ticks.length > 0);
});

/**
 * @param {number} descriptor one of the two outputs
 * @returns {EventEmitter} the stream that writes to it at once
 */
const outputOf = (descriptor) => {
	const stream = new EventEmitter();
	const isTerminal = askList(IS_TERMINAL, `${descriptor}`)[0] === "1";
	return Object.assign(stream, {
		fd: descriptor,
		writable: true,
		// As in Node.js, there only when it is one.
		...(isTerminal && { isTTY: true }),
		write(
			/** @type {unknown} */ chunk,
			/** @type {unknown} */ encoding,
			/** @type {unknown} */ callback
		) {
			if (typeof chunk !== "string" && !(chunk instanceof Uint8Array)) {
				throw require("./errors").wrongType(
					"chunk",
					["string", "Buffer", "TypedArray", "DataView"],
					chunk
				);
			}
			give(descriptor, "", typeof chunk === "string" ? encode(chunk) : chunk);
			const done = typeof encoding === "function" ? encoding : callback;
			if (typeof done === "function") process.nextTick(done);
			return true;
		},
		end(/** @type {unknown} */ chunk) {
			if (typeof chunk === "string" || chunk instanceof Uint8Array) {
				this.write(chunk);
			}
			return this;
		}
	});
};

const process = Object.assign(Object.create(EventEmitter.prototype), {
	title: "ironclad",
	// Not there, as in an older Node.js: programs test for it before they ask.
	getActiveResourcesInfo: undefined,
	version: `v${VERSION}`,
	versions: { node: VERSION },
	arch,
	platform,
	release: { name: "node" },
	argv,
	execArgv: [],
	execPath: argv[0],
	argv0: argv[0],
	env,
	pid: Number(id),
	features: {},
	config: {},
	stdout: outputOf(STANDARD_OUTPUT),
	stderr: outputOf(STANDARD_ERROR),
	cwd: () => askList(WORKING_DIRECTORY, "")[0],
	uptime: () => (Date.now() - started) / 1000,
	getBuiltinModule(/** @type {string} */ name) {
		const { isBuiltin } = require("./module");

		if (!isBuiltin(`${name}`)) return undefined;
		// Without its name, the compiler would look for a file.
		const find = require;
		return find(name);
	},
	umask: () => 18,
	kill(/** @type {number} */ target, /** @type {string | number=} */ signal) {
		if (!Number.isInteger(target)) {
			throw require("./errors").wrongType("pid", "number", target);
		}
		const answer = ask(
			CHANGE,
			`kill\0${target}\0${signal === undefined ? "SIGTERM" : signal}`
		);
		if (typeof answer === "number") {
			const error = systemError(answer, "kill");
			// Without what the code means, as Node.js has it.
			error.message = `kill ${error.code}`;
			throw error;
		}
		return true;
	},
	nextTick(/** @type {unknown} */ callback, /** @type {unknown[]} */ ...args) {
		checkFunction(callback, "callback");
		ticks.push({ callback, args, context: runtime.ASYNC_CONTEXT() });
		if (!isRunning) Promise.resolve().then(runTicks);
	},
	hrtime: Object.assign(
		(/** @type {[number, number] | undefined} */ since) => {
			const now = runtime.now();
			let seconds = Math.floor(now / 1000);
			let rest = Math.floor((now % 1000) * 1e6);
			if (since !== undefined) {
				seconds -= since[0];
				rest -= since[1];
				if (rest < 0) {
					seconds--;
					rest += 1e9;
				}
			}
			return [seconds, rest];
		},
		{ bigint: () => BigInt(Math.floor(runtime.now() * 1000)) * 1000n }
	),
	memoryUsage: Object.assign(
		() => askValue(FACT, "memoryUsage", "process.memoryUsage"),
		{ rss: () => process.memoryUsage().rss }
	),
	exit(/** @type {number | undefined} */ code) {
		if (code !== undefined) process.exitCode = code;
		if (!process._exiting) {
			process._exiting = true;
			process.emit("exit", process.exitCode || 0);
		}
		runtime.exit(Number(process.exitCode || 0));
	},
	abort() {
		runtime.exit(134);
	},
	chdir(/** @type {unknown} */ directory) {
		require("./errors").checkString(directory, "directory");
		const answer = ask(CHANGE, `chdir\0${directory}`);
		if (typeof answer === "number") {
			throw systemError(answer, "chdir", ` ${process.cwd()} -> '${directory}'`);
		}
	},
	emitWarning(
		/** @type {string | Error} */ warning,
		/** @type {unknown} */ type,
		/** @type {unknown} */ code
	) {
		const options =
			typeof type === "object" && type !== null ? type : { type, code };
		let error = warning;
		if (typeof warning === "string") {
			error = new Error(warning);
			error.name = String(options.type || "Warning");
		}
		if (options.code !== undefined) error.code = options.code;
		if (options.detail !== undefined) error.detail = options.detail;
		if (error.name === "DeprecationWarning" && process.noDeprecation) return;
		process.nextTick(() => {
			if (!process.noDeprecation || error.name !== "DeprecationWarning") {
				process.stderr.write(
					`(node:${process.pid}) ${error.code ? `[${error.code}] ` : ""}${error.toString()}\n`
				);
			}
			process.emit("warning", error);
		});
	}
});
EventEmitter.call(process);

/** @type {string | undefined} */
let end;

/**
 * Has the host tell of the end of the program, for what listens to it and for
 * the code it ends with.
 * @returns {void}
 */
const awaitEnd = () => {
	if (end !== undefined) return;

	const { follow } = require("./handles");

	end = askValue(AWAIT_END, "", "process.on");
	follow(end, (kind, code) => {
		if (process._exiting) return;
		if (kind === "exit") process._exiting = true;
		process.emit(kind, process.exitCode || code || 0);
		if (kind !== "exit") return;
		if (process.exitCode) runtime.exit(Number(process.exitCode));
	});
};

/**
 * @param {unknown} error what nothing caught
 * @param {string} origin `uncaughtException` or `unhandledRejection`
 * @param {Promise<unknown>=} promise the promise rejected with it
 * @returns {boolean} whether the program has something that took it
 */
const tellUncaught = (error, origin, promise) => {
	if (promise !== undefined && process.emit(origin, error, promise)) {
		return true;
	}
	if (process.listenerCount("uncaughtException") === 0) return false;
	process.emit("uncaughtException", error, origin);
	return true;
};

/**
 * @param {(value: unknown) => unknown} run runs jobs, or timers
 * @returns {(value: unknown) => unknown} the same, going on after an error a listener took
 */
const catching = (run) => (value) => {
	for (;;) {
		try {
			return run(value);
		} catch (error) {
			if (!tellUncaught(error, "uncaughtException")) throw error;
		}
	}
};

let isCatching = false;

/**
 * Has what the timers, the jobs and the events throw go to the listeners.
 * @returns {void}
 */
const catchAll = () => {
	if (isCatching) return;
	isCatching = true;
	// First, as what runs its events has to be within.
	require("./handles");

	runtime.UNCAUGHT(tellUncaught);
	const runJobs = runtime.RUN_JOBS();
	runtime.RUN_JOBS(catching(runJobs));
	const runTimers = runtime.RUN_TIMERS();
	runtime.RUN_TIMERS(catching(runTimers));
};
process.on("newListener", (type) => {
	if (type === "exit" || type === "beforeExit") {
		awaitEnd();
	} else if (type === "uncaughtException" || type === "unhandledRejection") {
		catchAll();
	}
});
/** @type {number | string | undefined} */
let exitCode;
Object.defineProperties(process, {
	exitCode: {
		get: () => exitCode,
		set(value) {
			exitCode = value;
			awaitEnd();
		},
		configurable: true,
		enumerable: true
	},
	ppid: {
		get: () => askValue(FACT, "parent", "process.ppid"),
		configurable: true,
		enumerable: true
	},
	stdin: {
		get() {
			let stdin;
			try {
				stdin = require("./process-stdin");
			} catch (error) {
				if (error.code !== "MODULE_NOT_FOUND") throw error;
				throw notSupported("process.stdin of a program that names no `stdin`");
			}
			Object.defineProperty(process, "stdin", {
				value: stdin,
				configurable: true,
				enumerable: true
			});
			return stdin;
		},
		configurable: true,
		enumerable: true
	}
});
if (platform !== "win32") {
	for (const [i, name] of [
		"getuid",
		"getgid",
		"geteuid",
		"getegid"
	].entries()) {
		process[name] = () => askValue(FACT, "user", `process.${name}`)[i];
	}
}
Object.defineProperty(process, Symbol.toStringTag, {
	value: "process",
	configurable: true
});

module.exports = process;
