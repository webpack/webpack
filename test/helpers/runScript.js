"use strict";

// Runs a script to its end on a thread of its own, for a check that compares
// what programs print: a thread starts in a fraction of what a process takes,
// more so from a Jest worker, whose memory a new process has to map first.

const {
	MessageChannel,
	Worker,
	receiveMessageOnPort
} = require("worker_threads");

/** @typedef {{ code: number | null, stdout: string, stderr: string }} ScriptAnswer what a script printed and its exit code, null where it ran out of time */

/**
 * @typedef {object} ScriptRunner
 * @property {import("worker_threads").MessagePort} port where it answers
 * @property {Int32Array} answered 1 once it has answered the last script
 */

/** @type {ScriptRunner | undefined} */
let runner;

// Starts each script and waits for it, so the caller's thread can block.
const RUNNER = `
const { Worker, workerData: { port, answered } } = require("worker_threads");
port.on("message", ([script, argv, timeout]) => {
	const worker = new Worker(script, { argv, stdout: true, stderr: true, execArgv: [] });
	const printed = { stdout: "", stderr: "" };
	let code = null;
	let late = false;
	let failed = false;
	// Its exit and the end of both its streams.
	let left = 3;
	const settle = () => {
		if (--left > 0) return;
		clearTimeout(timer);
		port.postMessage({ code, ...printed });
		Atomics.store(answered, 0, 1);
		Atomics.notify(answered, 0);
	};
	const timer = setTimeout(() => {
		late = true;
		worker.terminate();
	}, timeout);
	worker.on("error", (error) => {
		failed = true;
		printed.stderr += (error && error.stack) || error;
	});
	worker.on("exit", (exitCode) => {
		if (!late) code = failed ? 1 : exitCode;
		settle();
	});
	for (const name of ["stdout", "stderr"]) {
		worker[name].setEncoding("utf8");
		worker[name].on("data", (chunk) => { printed[name] += chunk; });
		worker[name].on("end", settle);
	}
});
`;

/**
 * Runs a script in a fresh isolate, with its own globals, module loaders and
 * `process.argv`, and waits for it.
 * @param {string} script the script's path
 * @param {string[]} argv its arguments
 * @param {number=} timeout how many milliseconds it may take
 * @returns {string} what it wrote to its standard output
 */
const runScript = (script, argv, timeout = 5000) => {
	if (runner === undefined) {
		const { port1, port2 } = new MessageChannel();
		const answered = new Int32Array(new SharedArrayBuffer(4));
		const worker = new Worker(RUNNER, {
			eval: true,
			execArgv: [],
			workerData: { port: port2, answered },
			transferList: [port2]
		});
		worker.unref();
		port1.unref();
		runner = { port: port1, answered };
	}
	const { port, answered } = runner;
	Atomics.store(answered, 0, 0);
	port.postMessage([script, argv, timeout]);
	// A wake can be the previous script's late notify, so the word is read again.
	while (Atomics.load(answered, 0) === 0) Atomics.wait(answered, 0, 0);
	const received = receiveMessageOnPort(port);
	const { code, stdout, stderr } = /** @type {{ message: ScriptAnswer }} */ (
		received
	).message;
	if (code !== 0) {
		throw new Error(
			`${script} ${argv.join(" ")} ${
				code === null
					? `took longer than ${timeout} ms`
					: `ended with code ${code}`
			}\n${stderr}`
		);
	}
	return stdout;
};

module.exports = runScript;
