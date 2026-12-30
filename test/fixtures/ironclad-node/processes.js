// cspell:ignore signope
// `child_process`: how processes start, what they write and how they end.
const childProcess = require("child_process");
const util = require("util");

const shell = (command, options) =>
	childProcess.spawn("sh", ["-c", command], options);

/**
 * @param {object} child a process
 * @param {boolean=} isOrdered whether what it writes comes in a known order
 * @returns {Promise<unknown[]>} its events and what it wrote
 */
const follow = (child) =>
	new Promise((resolve) => {
		const events = [];
		const output = ["", ""];
		for (const event of ["spawn", "exit", "error"]) {
			child.on(event, (...args) => {
				events.push([
					event,
					...args.map((item) =>
						item instanceof Error
							? [item.message, item.code, item.errno, item.path, item.spawnargs]
							: item
					)
				]);
			});
		}
		for (const [i, name] of ["stdout", "stderr"].entries()) {
			if (!child[name]) continue;
			child[name].on("data", (chunk) => {
				output[i] += chunk;
			});
		}
		child.on("close", (...args) => {
			resolve([events, output, args, child.exitCode, child.signalCode]);
		});
	});

exports.starts = async () => {
	const child = shell("cat; echo done >&2; exit 3", {
		env: { PATH: process.env.PATH, NAME: "value" }
	});
	child.stdin.write("first ");
	child.stdin.end("second");
	return [
		await follow(child),
		child.spawnfile,
		child.spawnargs,
		typeof child.pid
	];
};

exports.fails = async () => {
	const missing = childProcess.spawn("no-such-program", ["a"]);
	const outcome = await follow(missing);
	return [outcome, missing.pid];
};

exports.stops = async () => {
	const child = shell("sleep 5");
	const done = follow(child);
	const isSent = child.kill();
	const [, ...rest] = await done;
	const timed = await follow(
		shell("sleep 5", { timeout: 20, killSignal: "SIGINT" })
	);
	const controller = new AbortController();
	const aborted = follow(shell("sleep 5", { signal: controller.signal }));
	controller.abort();
	return [isSent, child.killed, rest, timed.slice(1), (await aborted)[0]];
};

exports.usesOtherStreams = async () => {
	const child = shell("echo a; echo b >&2; cat <&0", {
		stdio: ["ignore", "pipe", "ignore"]
	});
	return [await follow(child), child.stdin, child.stderr, child.stdio.length];
};

exports.runsCommands = async () => {
	const exec = util.promisify(childProcess.exec);
	const failure = await exec("echo out; echo no >&2; exit 2").catch(
		(error) => error
	);
	const bytes = await util.promisify(childProcess.execFile)(
		"printf",
		["%s", "a b"],
		{ encoding: "buffer" }
	);
	const much = await exec("printf 1234567890", { maxBuffer: 4 }).catch(
		(error) => error
	);
	return [
		await exec("printf '%s' \"$NAME\"", { env: { NAME: "x" } }),
		[failure.message, failure.code, failure.stdout, failure.stderr],
		[failure.cmd, failure.killed, failure.signal],
		bytes.stdout.toString("hex"),
		[much.message, much.code, much.stdout]
	];
};

exports.runsAtOnce = () => {
	const outcomes = [];
	const { pid, ...result } = childProcess.spawnSync(
		"sh",
		["-c", "cat; exit 4"],
		{
			input: "given",
			encoding: "utf8"
		}
	);
	outcomes.push(typeof pid, result);
	outcomes.push(
		childProcess.execSync("printf é").toString("hex"),
		childProcess.execFileSync("echo", ["a", "b"], { encoding: "utf8" }),
		childProcess.spawnSync("echo", ["a  b"], { shell: true }).stdout.toString()
	);
	for (const run of [
		() => childProcess.execSync("exit 5", { stdio: "pipe" }),
		() => childProcess.execFileSync("no-such-program"),
		() => childProcess.spawnSync("sleep", ["5"], { timeout: 20 }).error,
		() => childProcess.spawn(""),
		() => childProcess.spawn(5),
		() => childProcess.spawn("a", 5),
		() => shell("true").kill("SIGNOPE")
	]) {
		let error;
		try {
			error = run();
		} catch (thrown) {
			error = thrown;
		}
		outcomes.push([error.message, error.code, error.status, error.syscall]);
	}
	return outcomes;
};
