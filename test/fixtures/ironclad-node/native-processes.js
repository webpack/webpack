// How `child_process` starts and waits for processes, where a native program does that itself.
const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const end = (child) =>
	new Promise((resolve) => {
		const output = ["", ""];
		for (const [i, name] of ["stdout", "stderr"].entries()) {
			if (child[name]) {
				child[name].on("data", (part) => {
					output[i] += part;
				});
			}
		}
		child.on("close", (code, signal) => resolve([code, signal, ...output]));
	});

const synchronous = ({ pid, error, stdout, stderr, output, ...rest }) => ({
	...rest,
	isStarted: pid > 0,
	outputs: output && output.length,
	stdout: stdout && String(stdout),
	stderr: stderr && String(stderr),
	error: error && [error.message, error.code, error.errno, error.syscall]
});

exports.directories = async () => {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-child-"));
	const real = fs.realpathSync(directory);
	const [, , printed] = await end(
		childProcess.spawn("pwd", { cwd: directory })
	);
	const same = childProcess.execSync("pwd -P", { cwd: directory });
	fs.rmdirSync(directory);
	const missing = await new Promise((resolve) => {
		childProcess.spawn("pwd", { cwd: directory }).on("error", resolve);
	});
	return [
		path.basename(printed.trim()) === path.basename(directory),
		String(same).trim() === real,
		missing.message,
		missing.code
	];
};

exports.files = async () => {
	const name = path.join(os.tmpdir(), `ironclad-output-${process.pid}`);
	const file = fs.openSync(name, "w");
	const child = childProcess.spawn("sh", ["-c", "echo one; echo two >&2"], {
		stdio: ["ignore", file, file]
	});
	const ended = await end(child);
	fs.closeSync(file);
	const text = fs.readFileSync(name, "utf8");
	fs.unlinkSync(name);
	return [ended, text, child.stdout];
};

exports.otherStreams = async () => {
	const child = childProcess.spawn(
		"sh",
		["-c", "cat <&3 >&4; echo $1", "name", "argument"],
		{ stdio: ["ignore", "pipe", "ignore", "pipe", "pipe"] }
	);
	let text = "";
	child.stdio[4].on("data", (part) => {
		text += part;
	});
	child.stdio[3].end("through");
	return [await end(child), text, child.stdio.length];
};

exports.names = async () => [
	await end(childProcess.spawn("sh", ["-c", "echo $0"], { argv0: "other" })),
	await end(childProcess.spawn("no such file", { shell: true, env: {} })).then(
		([code]) => code
	),
	await end(
		childProcess.spawn("env", {
			env: { ONE: "1", TWO: "é=2", GONE: undefined }
		})
	)
];

exports.largeInput = async () => {
	const child = childProcess.spawn("cat");
	const text = "0123456789".repeat(100000);
	child.stdin.end(text);
	const [code, , output] = await end(child);
	return [code, output === text];
};

exports.ignoresInput = async () => {
	const child = childProcess.spawn("true");
	const errors = [];
	child.stdin.on("error", (error) => errors.push(error.code));
	const [code] = await end(child);
	child.stdin.write("late", () => {});
	return code;
};

exports.signals = async () => {
	const child = childProcess.spawn("sleep", ["10"]);
	const ended = end(child);
	const isRunning = process.kill(child.pid, 0);
	const isKilled = child.kill("SIGKILL");
	const outcome = await ended;
	let missing;
	try {
		process.kill(child.pid, 0);
	} catch (error) {
		missing = [error.message, error.code, error.errno, error.syscall];
	}
	return [isRunning, isKilled, outcome, child.kill(), missing];
};

exports.atOnce = () => [
	synchronous(childProcess.spawnSync("cat", { input: "x".repeat(300000) })),
	synchronous(childProcess.spawnSync("sh", ["-c", "kill -9 $$"])),
	synchronous(childProcess.spawnSync("no-such-file", ["a"])),
	synchronous(
		childProcess.spawnSync("sh", ["-c", "echo so far; sleep 9"], {
			timeout: 200
		})
	),
	synchronous(
		childProcess.spawnSync("sh", ["-c", "echo 1; echo 2 >&2"], {
			stdio: ["ignore", "pipe", "ignore"]
		})
	),
	synchronous(childProcess.spawnSync("true", { input: "y".repeat(500000) })),
	childProcess.spawnSync("yes", { maxBuffer: 1000 }).error.code,
	synchronous(
		childProcess.spawnSync("sh", ["-c", "exec >&- 2>&-; exit 3"], {
			timeout: 5000
		})
	)
];

exports.many = async () => {
	const codes = await Promise.all(
		Array.from({ length: 12 }, (_, i) =>
			end(childProcess.spawn("sh", ["-c", `echo ${i}; exit ${i}`]))
		)
	);
	return codes;
};

exports.facts = () => {
	const { uid, username, homedir, shell } = os.userInfo();
	const [cpu] = os.cpus();
	return [
		uid,
		username,
		homedir,
		shell,
		os.hostname(),
		os.release(),
		os.version(),
		os.machine(),
		os.totalmem(),
		os.cpus().length,
		cpu.model,
		Object.keys(cpu.times),
		os.networkInterfaces(),
		JSON.stringify(os.constants),
		os.loadavg().length,
		os.freemem() > 0,
		os.uptime() > 0,
		process.memoryUsage().rss > 1000,
		process.getuid()
	];
};
