import { constants } from "fs";
import fs from "fs/promises";
import os from "os";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { getCodspeedRunnerMode, getV8Flags } from "@codspeed/core";
import { Worker } from "jest-worker";
import { simpleGit } from "simple-git";

/**
 * @import {
 * 	BenchmarkResult,
 * 	Result,
 * 	BenchmarkWorkerMethods
 * } from "./harness/benchmark/benchmark.worker.mjs"
 */
/** @import { JestWorkerFarm } from "jest-worker" */
/** @typedef {JestWorkerFarm<BenchmarkWorkerMethods>} BenchmarkWorker */

/**
 * @typedef {object} Baseline
 * @property {string} name baseline name ("HEAD" or "BASE")
 * @property {string=} rev baseline revision
 * @property {string} path checked-out baseline directory
 */

/**
 * @typedef {object} Scenario
 * @property {string} name scenario name
 * @property {"development" | "production"} mode mode
 * @property {boolean=} watch watch (rebuild) scenario
 */

/**
 * @typedef {object} BenchmarkTask
 * @property {string} id task id (benchmark + scenario)
 * @property {string} benchmark benchmark name
 * @property {Scenario=} scenario scenario (omitted for `-unit` benchmarks)
 * @property {string=} unitTask the one task of a `-unit` benchmark to run
 * @property {Baseline[]} baselines baselines measured in one task
 */

// One libuv thread → fs completions fire in submission order, so module build
// order and allocation counts are deterministic run-to-run. Set before any async
// fs so libuv reads it at pool init; `??=` lets a CI override stand.
process.env.UV_THREADPOOL_SIZE ??= "1";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootPath = path.join(__dirname, "..");
const git = simpleGit(rootPath);
// Forwarded to workers so measured URIs stay `test/BenchmarkTestCases.benchmark.mjs::…`
// (identical to the pre-parallel harness), keeping CodSpeed history comparable.
const callingFile = path.relative(rootPath, fileURLToPath(import.meta.url));

const REV_LIST_REGEXP = /^([a-f0-9]+)\s*([a-f0-9]+)\s*([a-f0-9]+)?\s*$/;

const LAST_COMMIT = typeof process.env.LAST_COMMIT !== "undefined";

const checkV8Flags = () => {
	// Walltime measures only in the workers, which get its flags at fork.
	if (getCodspeedRunnerMode() === "walltime") return;
	const requiredFlags = getV8Flags().filter(
		(flag) => !flag.startsWith("--max-old-space-size")
	);
	const actualFlags = process.execArgv;
	const missingFlags = requiredFlags.filter(
		(flag) => !actualFlags.includes(flag)
	);
	if (missingFlags.length > 0) {
		// Missing flags invalidate deterministic benchmarking — hash and random seeds, GC
		// scheduling, JIT. Throw rather than warn so no run silently produces unstable
		// numbers; `yarn benchmark` sets them.
		throw new Error(
			`Missing required V8 flags for stable benchmarking: ${missingFlags.join(
				", "
			)}\nRun via \`yarn benchmark\` so the flags declared in package.json are applied.`
		);
	}
};

checkV8Flags();

/**
 * @param {[string, string, string, string | undefined]} revList rev list
 * @returns {Promise<string>} head
 */
async function getHead(revList) {
	if (typeof process.env.HEAD !== "undefined") {
		return process.env.HEAD;
	}

	// On CI we take the latest commit `merge commit` as a head
	if (revList[3]) {
		return revList[3];
	}

	// Otherwise we take the latest commit
	return revList[1];
}

/**
 * @param {string} head head
 * @param {[string, string, string, string | undefined]} revList rev list
 * @returns {Promise<string>} base
 */
async function getBase(head, revList) {
	if (typeof process.env.BASE !== "undefined") {
		return process.env.BASE;
	}

	if (revList[3]) {
		return revList[2];
	}

	const branchName = await git.raw(["rev-parse", "--abbrev-ref", "HEAD"]);

	if (branchName.trim() !== "main") {
		const resultParents = await git.raw([
			"rev-list",
			"--parents",
			"-n",
			"1",
			"main"
		]);

		const revList = REV_LIST_REGEXP.exec(resultParents);

		if (!revList || !revList[1] || !revList[2]) {
			throw new Error("No parent commit found");
		}

		if (head === revList[1]) {
			return revList[2];
		}

		return revList[1];
	}

	return revList[2];
}

/**
 * @returns {Promise<{ name: string, rev?: string }[]>} baseline revs
 */
async function getBaselineRevs() {
	if (LAST_COMMIT) {
		return [
			{
				name: "HEAD"
			}
		];
	}

	const resultParents = await git.raw([
		"rev-list",
		"--parents",
		"-n",
		"1",
		"HEAD"
	]);
	const revList =
		/** @type {[string, string, string, string | undefined] | null} */
		(REV_LIST_REGEXP.exec(resultParents));

	if (!revList) throw new Error("Invalid result from git rev-list");

	const head = await getHead(revList);
	const base = await getBase(head, revList);

	if (!head || !base) {
		throw new Error("No baseline found");
	}

	return [
		{
			name: "HEAD",
			rev: head
		},
		{
			name: "BASE",
			rev: base
		}
	];
}

/**
 * @template T
 * @param {T[]} array an array
 * @param {number} n number of chunks
 * @returns {T[][]} splitted to n chunks
 */
function splitToNChunks(array, n) {
	/** @type {T[][]} */
	const result = [];

	for (let i = n; i > 0; i--) {
		result.push(
			/** @type {T[]} */
			(array.splice(0, Math.ceil(array.length / i)))
		);
	}

	return result;
}

/**
 * Memory and simulation measure each task in its own process, so its shard
 * cannot change its result: deal tasks round-robin to even out the shards' time.
 * @returns {boolean} whether tasks are dealt round-robin across shards
 */
const isRoundRobinMode = () => {
	const mode = getCodspeedRunnerMode();
	return mode === "memory" || mode === "simulation";
};

/**
 * Picks this shard's tasks by their measured seconds in `benchmarkTimings.json`:
 * longest first, each to the shard with the least time so far. Round-robin left
 * the slowest simulation shard 25 minutes behind the fastest.
 * @template T
 * @param {T[]} tasks tasks, in the same order on every shard
 * @param {(task: T) => string} getId the task's id in the timings
 * @param {Record<string, number>} timings measured seconds by task id
 * @param {[number, number]} shard shard [part, count]
 * @returns {T[]} the tasks this shard runs, in their original order
 */
const pickShardTasksByTime = (tasks, getId, timings, shard) => {
	const known = Object.values(timings).sort((a, b) => a - b);
	// A task added since the timings were measured counts as a typical one.
	const fallback = known.length > 0 ? known[Math.floor(known.length / 2)] : 1;
	const weighted = tasks.map((task, index) => ({
		index,
		seconds: timings[getId(task)] ?? fallback
	}));
	weighted.sort((a, b) => b.seconds - a.seconds || a.index - b.index);
	const loads = Array.from({ length: shard[1] }, () => 0);
	/** @type {Set<number>} */
	const picked = new Set();

	for (const { index, seconds } of weighted) {
		const target = loads.indexOf(Math.min(...loads));
		loads[target] += seconds;
		if (target === shard[0] - 1) picked.add(index);
	}

	return tasks.filter((_, index) => picked.has(index));
};

/**
 * Groups tasks that must not run at the same time: a case's scenarios share its
 * files, which some edit between iterations. Unit benches only read, so each stands alone.
 * @param {BenchmarkTask[]} tasks benchmark tasks
 * @param {Record<string, number>} timings measured seconds by task id
 * @returns {BenchmarkTask[][]} the groups, the longest first
 */
const groupTasks = (tasks, timings) => {
	/** @type {Map<string, BenchmarkTask[]>} */
	const groups = new Map();

	for (const task of tasks) {
		const key = task.unitTask === undefined ? task.benchmark : task.id;
		const group = groups.get(key);

		if (group === undefined) groups.set(key, [task]);
		else group.push(task);
	}

	/**
	 * @param {BenchmarkTask[]} group tasks of one group
	 * @returns {number} their measured seconds
	 */
	const getSeconds = (group) =>
		group.reduce((sum, { id }) => sum + (timings[id] ?? 0), 0);

	return [...groups.values()].sort((a, b) => getSeconds(b) - getSeconds(a));
};

class BenchmarkRunner {
	constructor() {
		/** @type {Scenario[]} */
		this.scenarios = [
			{
				name: "mode-development",
				mode: "development"
			},
			{
				name: "mode-development-rebuild",
				mode: "development",
				watch: true
			},
			{
				name: "mode-production",
				mode: "production"
			}
		];
		/** @type {string} */
		this.casesPath = path.join(__dirname, "benchmarkCases");
		/** @type {string} */
		this.baseOutputPath = path.join(__dirname, "js", "benchmark");
		/** @type {BenchmarkWorker | undefined} */
		this.workerPool = undefined;
	}

	/**
	 * Check out the required git revisions and clear stale build output.
	 * @returns {Promise<Baseline[]>} baselines
	 */
	async initialize() {
		const baselinesPath = path.join(__dirname, "js", "benchmark-baselines");
		const baselineRevisions = await getBaselineRevs();

		try {
			await fs.mkdir(baselinesPath, { recursive: true });
		} catch (_err) {
			// cloning the baselines below reports a missing directory
		}

		/** @type {Baseline[]} */
		const baselines = [];

		for (const baselineInfo of baselineRevisions) {
			const baselineRevision = baselineInfo.rev;
			const baselinePath =
				baselineRevision === undefined
					? path.resolve(__dirname, "../")
					: path.resolve(baselinesPath, baselineRevision);

			try {
				await fs.access(path.resolve(baselinePath, ".git"), constants.R_OK);
			} catch (err) {
				if (!baselineRevision) {
					throw new Error("No baseline revision", { cause: err });
				}

				try {
					await fs.mkdir(baselinePath);
				} catch (_err) {
					// it exists from an earlier run
				}

				const gitIndex = path.resolve(rootPath, ".git/index");
				const index = await fs.readFile(gitIndex);
				const prevHead = await git.raw(["rev-list", "-n", "1", "HEAD"]);

				await simpleGit(baselinePath).raw([
					"--git-dir",
					path.join(rootPath, ".git"),
					"reset",
					"--hard",
					baselineRevision
				]);

				await git.raw(["reset", "--soft", prevHead.split("\n", 1)[0]]);
				await fs.writeFile(gitIndex, index);
			} finally {
				baselines.push({
					name: baselineInfo.name,
					rev: baselineRevision,
					path: baselinePath
				});
			}
		}

		await fs.rm(this.baseOutputPath, { recursive: true, force: true });

		return baselines;
	}

	/**
	 * Discover benchmark case directories, honoring FILTER / NEGATIVE_FILTER and
	 * interleaving the long-running cases so shards stay balanced.
	 * @returns {Promise<string[]>} benchmark names
	 */
	async discoverBenchmarks() {
		// Empty means unset: `new RegExp("")` matches every case, so an empty
		// NEGATIVE_FILTER would exclude all of them.
		const FILTER = process.env.FILTER
			? new RegExp(process.env.FILTER)
			: undefined;

		const NEGATIVE_FILTER = process.env.NEGATIVE_FILTER
			? new RegExp(process.env.NEGATIVE_FILTER)
			: undefined;

		/** @type {string[]} */
		const allBenchmarks = (await fs.readdir(this.casesPath))
			.filter(
				(item) =>
					!item.includes("_") &&
					(FILTER ? FILTER.test(item) : true) &&
					(NEGATIVE_FILTER ? !NEGATIVE_FILTER.test(item) : true)
			)
			.sort((a, b) => a.localeCompare(b));

		/** @type {string[]} */
		const benchmarks = allBenchmarks.filter((item) => !item.includes("-long"));
		/** @type {string[]} */
		const longBenchmarks = allBenchmarks.filter((item) =>
			item.includes("-long")
		);

		if (longBenchmarks.length > 0) {
			const spacing = Math.max(
				1,
				Math.floor(benchmarks.length / longBenchmarks.length)
			);

			for (const [index, value] of longBenchmarks.entries()) {
				benchmarks.splice(index * spacing, 0, value);
			}
		}

		return benchmarks;
	}

	/**
	 * Build the benchmark tasks for this shard. Each non-unit benchmark expands
	 * to one task per scenario (all baselines measured within the task); `-unit`
	 * benchmarks have no scenarios and become a single task; `-runtime`
	 * benchmarks skip the rebuild scenario, which emits the same output as the
	 * initial build.
	 * @param {string[]} benchmarks discovered benchmarks
	 * @param {[number, number]} shard shard [part, count]
	 * @param {Baseline[]} baselines baselines
	 * @returns {BenchmarkTask[]} benchmark tasks
	 */
	createBenchmarkTasks(benchmarks, shard, baselines) {
		const countOfBenchmarks = benchmarks.length;

		if (countOfBenchmarks < shard[1]) {
			throw new Error(
				`Shard upper limit is more than count of benchmarks, count of benchmarks is ${countOfBenchmarks}, shard is ${shard[1]}`
			);
		}

		// Dealt round-robin in `run()` once unit benchmarks are split per bench.
		const roundRobin = isRoundRobinMode();
		const shardBenchmarks = roundRobin
			? benchmarks
			: splitToNChunks([...benchmarks], shard[1])[shard[0] - 1];

		/** @type {BenchmarkTask[]} */
		const benchmarkTasks = [];

		for (const benchmark of shardBenchmarks) {
			if (benchmark.includes("-unit")) {
				benchmarkTasks.push({ id: benchmark, benchmark, baselines });
				continue;
			}

			const scenarios = benchmark.includes("-runtime")
				? this.scenarios.filter((scenario) => !scenario.watch)
				: this.scenarios;

			for (const scenario of scenarios) {
				benchmarkTasks.push({
					id: `${benchmark}-${scenario.name}`,
					benchmark,
					scenario,
					baselines
				});
			}
		}

		return benchmarkTasks;
	}

	/**
	 * Run each benchmark's `options.setup()` once (e.g. generate module trees).
	 * Done in the orchestrator so parallel workers observe a ready filesystem.
	 * @param {BenchmarkTask[]} benchmarkTasks benchmark tasks
	 * @returns {Promise<void>}
	 */
	async prepareBenchmarkTasks(benchmarkTasks) {
		/** @type {Set<string>} */
		const prepared = new Set();

		for (const { benchmark } of benchmarkTasks) {
			if (prepared.has(benchmark)) continue;
			prepared.add(benchmark);

			const optionsPath = path.resolve(
				this.casesPath,
				benchmark,
				"options.mjs"
			);

			try {
				await fs.stat(optionsPath);
			} catch (err) {
				// Only a missing options.mjs is optional; anything else would
				// otherwise measure a fixture that never got built.
				if (/** @type {NodeJS.ErrnoException} */ (err).code !== "ENOENT") {
					throw err;
				}
				continue;
			}

			const options = await import(pathToFileURL(optionsPath).href);

			if (typeof options.setup !== "undefined") {
				await options.setup();
			}
		}
	}

	/**
	 * Expand each `-unit` benchmark into one task per bench it registers, so each
	 * runs in a fresh worker: an earlier bench's inline caches and heap would
	 * otherwise change a later one's result. Runs after the cases' `setup()`.
	 * @param {BenchmarkTask[]} benchmarkTasks benchmark tasks
	 * @returns {Promise<BenchmarkTask[]>} benchmark tasks, one per unit bench
	 */
	async splitUnitTasks(benchmarkTasks) {
		// Without CodSpeed the pool reuses its workers, so splitting isolates nothing.
		if (getCodspeedRunnerMode() === "disabled") return benchmarkTasks;

		/** @type {BenchmarkTask[]} */
		const result = [];

		for (const task of benchmarkTasks) {
			if (!task.benchmark.includes("-unit")) {
				result.push(task);
				continue;
			}

			const benchmarkPath = path.resolve(
				this.casesPath,
				task.benchmark,
				"index.bench.mjs"
			);
			/** @type {string[]} */
			const names = [];

			try {
				const registerBenchmarks = await import(
					pathToFileURL(benchmarkPath).href
				);

				registerBenchmarks.default({
					/**
					 * @param {string} name bench name
					 */
					add(name) {
						names.push(name);
					}
				});
			} catch (_err) {
				// Left whole, so its worker fails and reports it beside the other cases.
				result.push(task);
				continue;
			}

			for (const name of names) {
				result.push({
					...task,
					id: `${task.benchmark}: ${name}`,
					unitTask: name
				});
			}
		}

		return result;
	}

	/**
	 * Compare HEAD vs BASE for each grouped result (walltime / local runs only;
	 * CodSpeed analysis modes report through their own instrumentation).
	 * @param {BenchmarkResult[]} benchmarkResults benchmark results
	 * @returns {void}
	 */
	processResults(benchmarkResults) {
		/** @type {Map<string, Result[]>} */
		const statsByTests = new Map();

		for (const { results } of benchmarkResults) {
			for (const result of results) {
				const { collectBy } = result;
				if (!collectBy) continue;

				const allStats = statsByTests.get(collectBy);

				if (!allStats) {
					statsByTests.set(collectBy, [result]);
					continue;
				}

				allStats.push(result);

				const firstStats = allStats[0];
				const secondStats = allStats[1];

				console.log(
					`Result: ${firstStats.text} is ${Math.round(
						(secondStats.mean / firstStats.mean) * 100 - 100
					)}% ${secondStats.maxConfidence < firstStats.minConfidence ? "slower than" : secondStats.minConfidence > firstStats.maxConfidence ? "faster than" : "the same as"} ${secondStats.text}`
				);
			}
		}
	}

	/**
	 * Aggregate settled task results and throw if any task failed.
	 * @param {BenchmarkTask[]} benchmarkTasks benchmark tasks
	 * @param {PromiseSettledResult<BenchmarkResult>[]} settledResults settled results
	 * @returns {void}
	 */
	finalizeResults(benchmarkTasks, settledResults) {
		/** @type {BenchmarkResult[]} */
		const benchmarkResults = [];
		/** @type {string[]} */
		const failedTasks = [];
		/** @type {unknown} */
		let firstFailure;

		for (const [index, settled] of settledResults.entries()) {
			if (settled.status === "fulfilled") {
				benchmarkResults.push(settled.value);
			} else {
				const { id } = benchmarkTasks[index];

				failedTasks.push(id);
				// The rejection is the only description of what broke; without it a
				// failing case reports a task id and nothing else.
				console.error(`Failed: ${id}`, settled.reason);
				if (failedTasks.length === 1) firstFailure = settled.reason;
			}
		}

		if (benchmarkResults.length > 0) {
			this.processResults(benchmarkResults);
		}

		if (failedTasks.length > 0) {
			throw new Error(
				`${failedTasks.length} benchmark task(s) failed: ${failedTasks.join(", ")}`,
				{ cause: firstFailure }
			);
		}
	}

	/**
	 * Run benchmark tasks across a pool of worker processes.
	 * @param {BenchmarkTask[]} benchmarkTasks benchmark tasks
	 * @param {Record<string, number>} timings measured seconds by task id, to start the longest first
	 * @returns {Promise<void>}
	 */
	async runInWorkers(benchmarkTasks, timings) {
		const cpuCount =
			typeof os.availableParallelism === "function"
				? os.availableParallelism()
				: os.cpus().length;
		const cpuWorkers = Math.max(1, cpuCount - 1);

		// Simulation is the only Valgrind mode; its shadow memory is only freed
		// on process exit.
		const underValgrind = getCodspeedRunnerMode() === "simulation";
		// Memory mode measures each task alone in a fresh process, so its counts
		// don't depend on which tasks share a shard and match a filtered local run.
		const isolated = getCodspeedRunnerMode() === "memory";
		// Walltime times every task alone, so no other build competes for the CPU,
		// and in a fresh process, so earlier tasks leave no JIT or heap state.
		const walltime = getCodspeedRunnerMode() === "walltime";

		// Bound the pool by RAM, not just cores: a case peaks near 2.5 GiB under
		// Valgrind, so 16 GiB fits three workers.
		const totalGiB = os.totalmem() / 1024 ** 3;
		const reserveGiB = 3;
		const perWorkerGiB = underValgrind ? 4 : 1.5;
		const memWorkers = Math.max(
			1,
			Math.floor((totalGiB - reserveGiB) / perWorkerGiB)
		);

		// CodSpeed's runner tracks one benchmark at a time: concurrent workers
		// interleave start/stop markers and the run reports no results.
		const numWorkers =
			isolated || walltime ? 1 : Math.min(cpuWorkers, memWorkers);
		// Memory mode counts native allocations, so V8's own work must stay out of them:
		// Maglev compiles despite `--no-opt`, helper threads split GC work, and a major
		// GC starts on a timer or falls inside the sample by a few KB of live heap.
		const memoryV8Flags = isolated
			? [
					"--no-maglev",
					"--single-threaded",
					"--no-incremental-marking",
					"--initial-old-space-size=1024"
				]
			: [];

		const workerPool = /** @type {BenchmarkWorker} */ (
			new Worker(
				path.resolve(__dirname, "harness/benchmark/benchmark.worker.mjs"),
				{
					exposedMethods: ["run"],
					numWorkers,
					// Valgrind memory accumulates across builds and frees only on exit, so
					// recycle the worker after each task (`0` = always restart) to cap peak
					// at one build's footprint; otherwise a shard OOMs mid-run (exit 143).
					idleMemoryLimit:
						underValgrind || isolated || walltime ? 0 : undefined,
					// Forward the V8 flags CodSpeed needs (seeds, --no-opt, …) so the
					// child processes measure under the same deterministic conditions.
					forkOptions: {
						silent: false,
						execArgv: [...getV8Flags(), ...memoryV8Flags]
					}
				}
			)
		);
		this.workerPool = workerPool;

		console.log(
			`\nRunning ${benchmarkTasks.length} benchmark task(s) across ${numWorkers} worker(s) (cpu cap ${cpuWorkers}, memory cap ${memWorkers} @ ${totalGiB.toFixed(1)} GiB)\n`
		);

		try {
			/** @type {Map<BenchmarkTask, PromiseSettledResult<BenchmarkResult>>} */
			const settledResults = new Map();
			/**
			 * @param {Iterable<BenchmarkTask[]>} groups groups to run one after another
			 * @returns {Promise<void>}
			 */
			const runGroups = async (groups) => {
				for (const group of groups) {
					for (const task of group) {
						const [settled] = await Promise.allSettled([
							workerPool.run({
								task,
								casesPath: this.casesPath,
								baseOutputPath: this.baseOutputPath,
								callingFile
							})
						]);

						settledResults.set(task, settled);
					}
				}
			};
			/** @type {BenchmarkTask[]} */
			const rebuildTasks = [];
			/** @type {BenchmarkTask[]} */
			const otherTasks = [];

			for (const task of benchmarkTasks) {
				(task.scenario?.watch ? rebuildTasks : otherTasks).push(task);
			}

			// One iterator for all runners, so each group is taken once.
			const queue = groupTasks(otherTasks, timings).values();

			await Promise.all(
				Array.from({ length: numWorkers }, () => runGroups(queue))
			);
			// A rebuild's count depends on when the file watcher reports the change,
			// which a busy machine delays, so each runs alone.
			await runGroups([rebuildTasks]);
			this.finalizeResults(
				benchmarkTasks,
				benchmarkTasks.map(
					(task) =>
						/** @type {PromiseSettledResult<BenchmarkResult>} */
						(settledResults.get(task))
				)
			);
		} finally {
			await workerPool.end();
		}
	}

	/**
	 * Entry point: prepare baselines, discover and shard benchmarks, then run.
	 * @returns {Promise<void>}
	 */
	async run() {
		const baselines = await this.initialize();
		const benchmarks = await this.discoverBenchmarks();

		const shard =
			typeof process.env.SHARD !== "undefined"
				? /** @type {[number, number]} */ (
						process.env.SHARD.split("/").map((item) =>
							Number.parseInt(item, 10)
						)
					)
				: /** @type {[number, number]} */ ([1, 1]);

		if (
			typeof shard[0] === "undefined" ||
			typeof shard[1] === "undefined" ||
			Number.isNaN(shard[0]) ||
			Number.isNaN(shard[1]) ||
			shard[0] > shard[1] ||
			shard[0] <= 0 ||
			shard[1] <= 0
		) {
			throw new Error(
				`Invalid \`SHARD\` value - it should be less then a part and more than zero, shard part is ${shard[0]}, count of shards is ${shard[1]}`
			);
		}

		const benchmarkTasks = this.createBenchmarkTasks(
			benchmarks,
			shard,
			baselines
		);

		await this.prepareBenchmarkTasks(benchmarkTasks);

		const splitTasks = await this.splitUnitTasks(benchmarkTasks);

		if (getCodspeedRunnerMode() === "simulation") {
			/** @type {Record<string, number>} */
			const timings = JSON.parse(
				await fs.readFile(path.join(__dirname, "benchmarkTimings.json"), "utf8")
			);

			await this.runInWorkers(
				pickShardTasksByTime(splitTasks, (task) => task.id, timings, shard),
				timings
			);
			return;
		}

		await this.runInWorkers(
			isRoundRobinMode()
				? splitTasks.filter((_, index) => index % shard[1] === shard[0] - 1)
				: splitTasks,
			{}
		);
	}
}

/**
 * @returns {void}
 */
function logSystemInfo() {
	const cpu = process.cpuUsage();
	console.log("=== CPU ===");
	console.log("Process CPU (ms):", {
		user: (cpu.user / 1000).toFixed(1),
		system: (cpu.system / 1000).toFixed(1)
	});
	console.log(
		"Load average (1/5/15 min):",
		os.loadavg().map((v) => v.toFixed(2))
	);

	const mem = process.memoryUsage();
	console.log("=== Process Memory (MB) ===");
	console.log({
		rss: (mem.rss / 1024 / 1024).toFixed(1),
		heapTotal: (mem.heapTotal / 1024 / 1024).toFixed(1),
		heapUsed: (mem.heapUsed / 1024 / 1024).toFixed(1),
		external: (mem.external / 1024 / 1024).toFixed(1),
		arrayBuffers: (mem.arrayBuffers / 1024 / 1024).toFixed(1)
	});

	const totalMem = os.totalmem();
	const freeMem = os.freemem();
	console.log("=== System Memory (MB) ===");
	console.log({
		total: (totalMem / 1024 / 1024).toFixed(1),
		free: (freeMem / 1024 / 1024).toFixed(1),
		used: ((totalMem - freeMem) / 1024 / 1024).toFixed(1),
		usagePercent: `${(((totalMem - freeMem) / totalMem) * 100).toFixed(1)}%`
	});

	console.log("Process uptime:", `${process.uptime().toFixed(1)}s`);
}

process.on("SIGTERM", () => {
	console.log(">>> Received SIGTERM");
	logSystemInfo();
	// eslint-disable-next-line n/no-process-exit
	process.exit(0);
});

process.on("exit", (code) => {
	console.log(">>> Exiting with code:", code);
	logSystemInfo();
});

await new BenchmarkRunner().run();
