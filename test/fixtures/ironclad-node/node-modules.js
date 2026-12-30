// The smaller modules and globals of Node.js, and what says it is not there.
const asyncHooks = require("async_hooks");
const events = require("events");
const { createRequire, isBuiltin } = require("module");
const os = require("os");
const querystring = require("querystring");
const readline = require("readline");
const { PassThrough, Readable } = require("stream");
const { MessageChannel, isMainThread } = require("worker_threads");

const outcome = (run) => {
	try {
		return run();
	} catch (error) {
		return `${error.name}: ${error.message} ${error.code}`;
	}
};

exports.readsLines = async () => {
	const log = [];
	const lines = readline.createInterface({
		input: Readable.from(["one\ntw", "o\r", "\nthree\r\n\nla", "st"])
	});
	lines.on("line", (line) => log.push(line));
	lines.on("close", () => log.push("closed"));
	await events.once(lines, "close");
	for await (const line of readline.createInterface({
		input: Readable.from(["a\nb\nc"]),
		crlfDelay: Infinity
	})) {
		log.push(line);
	}
	const input = new PassThrough();
	const output = new PassThrough({ encoding: "utf8" });
	const own = readline.createInterface({ input, output });
	const answer = new Promise((resolve) => {
		own.question("name? ", resolve);
	});
	input.write("someone\n");
	log.push(await answer);
	own.setPrompt("$ ");
	own.prompt();
	own.close();
	log.push(
		output.read(),
		outcome(() => own.question("again", () => {}))
	);
	readline.cursorTo(output, 3, 4);
	readline.moveCursor(output, -1, 2);
	readline.clearLine(output, 0);
	readline.clearScreenDown(output);
	log.push(output.read());
	return log;
};

exports.keepsContext = async () => {
	const storage = new asyncHooks.AsyncLocalStorage();
	const seen = [];
	const note = (name) => seen.push([name, storage.getStore()]);
	await storage.run("a", async () => {
		note("start");
		await null;
		note("await");
		await new Promise((resolve) => {
			setTimeout(() => {
				note("timeout");
				resolve();
			}, 1);
		});
		note("after");
		process.nextTick(note, "tick");
		setImmediate(note, "immediate");
		queueMicrotask(() => note("microtask"));
		await Promise.all([
			storage.run("b", async () => {
				await null;
				note("inner");
			}),
			Promise.resolve().then(() => note("then"))
		]);
		storage.exit(() => note("exit"));
		note("end");
	});
	note("outside");
	const bound = storage.run("c", () =>
		asyncHooks.AsyncResource.bind(() => storage.getStore())
	);
	seen.push(bound());
	const pending = new Promise((resolve) => {
		setTimeout(resolve, 1);
	});
	const later = storage.run("d", () => pending.then(() => storage.getStore()));
	seen.push(await later, storage.getStore());
	await new Promise((resolve) => {
		setImmediate(resolve);
	});
	return seen;
};

exports.waitsForEvents = async () => {
	const emitter = new events.EventEmitter();
	const log = [];
	setImmediate(() => {
		emitter.emit("a", 1, 2);
		emitter.emit("a", 3);
		emitter.emit("end");
	});
	for await (const value of events.on(emitter, "a", { close: ["end"] })) {
		log.push(value);
	}
	const controller = new AbortController();
	const waiting = events
		.once(emitter, "b", { signal: controller.signal })
		.catch((error) => [error.name, error.code]);
	controller.abort();
	log.push(await waiting, emitter.eventNames());
	return log;
};

exports.hasTargets = () => {
	const target = new EventTarget();
	const log = [];
	const listener = {
		handleEvent(event) {
			log.push(event.type, event.target === target, event.detail);
			event.preventDefault();
		}
	};
	target.addEventListener("a", listener, { once: true });
	target.addEventListener("a", () => log.push("second"));
	log.push(
		target.dispatchEvent(
			new CustomEvent("a", { cancelable: true, detail: { b: 1 } })
		),
		target.dispatchEvent(new Event("a"))
	);
	const { signal } = new AbortController();
	const any = AbortSignal.any([signal, AbortSignal.abort("why")]);
	log.push(signal.aborted, any.aborted, any.reason);
	log.push(outcome(() => AbortSignal.abort().throwIfAborted()));
	const error = new DOMException("text", "NotFoundError");
	log.push(error.name, error.code, error.message, error instanceof Error);
	return log;
};

exports.clones = () => {
	const cycle = { list: [1, , "a"], date: new Date(0), text: /x/gi };
	cycle.self = cycle;
	cycle.map = new Map([[{ a: 1 }, new Set([2n])]]);
	cycle.bytes = new Uint8Array([1, 2, 3]).subarray(1);
	const copy = structuredClone(cycle);
	const error = structuredClone(new RangeError("far"));
	return [
		copy.self === copy,
		copy.list,
		1 in copy.list,
		copy.date.getTime(),
		String(copy.text),
		[...copy.map].map(([key, value]) => [key, [...value].map(String)]),
		[...copy.bytes],
		error instanceof RangeError,
		error.message,
		outcome(() => structuredClone(new WeakMap())),
		outcome(() => structuredClone({ a: Symbol("s") }))
	];
};

exports.passesMessages = async () => {
	const { port1, port2 } = new MessageChannel();
	const received = [];
	port2.on("message", (message) => received.push(message));
	port1.postMessage({ a: [1] });
	port1.postMessage("b");
	await new Promise((resolve) => {
		setTimeout(resolve, 5);
	});
	port1.close();
	return [received, isMainThread];
};

exports.parsesQueries = () => [
	{ ...querystring.parse("a=1&b=2&a=3&c&=d&e=%E2%82%AC+x&f=%zz") },
	{ ...querystring.parse("a:1;b:2", ";", ":") },
	querystring.stringify({ a: [1, "b c"], d: true, e: null, f: "é&", g: NaN }),
	querystring.escape("a b*c'd"),
	querystring.unescape("%41%zz%E9")
];

exports.knowsItsSystem = () => [
	os.EOL,
	os.type(),
	os.hostname(),
	os.cpus().length,
	os.availableParallelism() > 0,
	os.totalmem(),
	os.userInfo().username,
	os.constants.signals.SIGINT,
	os.release(),
	process.memoryUsage().rss > 0,
	process.getuid(),
	process.ppid > 0
];

exports.findsModules = () => {
	const own = createRequire(__filename);
	return [
		own("os") === os,
		own.resolve("fs"),
		isBuiltin("node:fs"),
		isBuiltin("lodash"),
		// Jest has a `createRequire` of its own, with another code.
		outcome(() => createRequire("relative")).replace(/ \w+$/, "")
	];
};

exports.timesItself = async () => {
	const log = [];
	const timer = setTimeout(() => log.push("never"), 1);
	log.push(
		typeof timer,
		timer.hasRef(),
		timer.unref() === timer,
		timer.hasRef(),
		typeof +timer
	);
	clearTimeout(+timer);
	const again = setTimeout(() => log.push("again"), 2);
	await new Promise((resolve) => {
		setTimeout(resolve, 20);
	});
	again.refresh();
	await new Promise((resolve) => {
		const every = setInterval(() => {
			clearInterval(every);
			resolve();
		}, 15);
	});
	return log;
};
