/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `process`, what a program sees of itself: its arguments, its environment as
 * the host gives it, the two outputs and `nextTick`.
 */

const { checkFunction, makeError } = require("./errors");
const EventEmitter = require("./events");
const {
	ARGUMENTS,
	ENVIRONMENT,
	IS_TERMINAL,
	PLATFORM,
	STANDARD_ERROR,
	STANDARD_OUTPUT,
	WORKING_DIRECTORY,
	askList,
	encode,
	give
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

/** @type {{ callback: Function, args: unknown[] }[]} */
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
			const { callback, args } = running[i];
			try {
				callback(...args);
			} catch (error) {
				// Those after the one that threw still run, later.
				ticks = [...running.slice(i + 1), ...ticks];
				throw error;
			}
		}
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
	exitCode: undefined,
	features: {},
	config: {},
	stdout: outputOf(STANDARD_OUTPUT),
	stderr: outputOf(STANDARD_ERROR),
	cwd: () => askList(WORKING_DIRECTORY, "")[0],
	uptime: () => (Date.now() - started) / 1000,
	umask: () => 18,
	nextTick(/** @type {unknown} */ callback, /** @type {unknown[]} */ ...args) {
		checkFunction(callback, "callback");
		ticks.push({ callback, args });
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
	memoryUsage: () => {
		throw makeError(
			Error,
			"ERR_METHOD_NOT_IMPLEMENTED",
			"process.memoryUsage is not part of the dynamic mode"
		);
	},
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
	chdir() {
		throw makeError(
			Error,
			"ERR_METHOD_NOT_IMPLEMENTED",
			"process.chdir is not part of the dynamic mode"
		);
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
Object.defineProperty(process, Symbol.toStringTag, {
	value: "process",
	configurable: true
});

module.exports = process;
