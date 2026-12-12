"use strict";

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
	const weighted = tasks.map((task, index) => {
		const seconds = timings[getId(task)];
		return { index, seconds: seconds === undefined ? fallback : seconds };
	});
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
 * Picks the tasks one shard runs: by measured time under simulation, dealt
 * round-robin under memory, and all of them otherwise (the benchmarks were
 * already split). Throws when the shard gets none, which would pass measuring nothing.
 * @template T
 * @param {T[]} tasks tasks, in the same order on every shard
 * @param {[number, number]} shard shard [part, count]
 * @param {string} mode the CodSpeed runner mode
 * @param {(task: T) => string} getId the task's id in the timings
 * @param {() => Record<string, number>} readTimings measured seconds by task id, read only under simulation
 * @returns {T[]} the tasks this shard runs, in their original order
 */
const benchmarkShardTasks = (tasks, shard, mode, getId, readTimings) => {
	const shardTasks =
		mode === "simulation"
			? pickShardTasksByTime(tasks, getId, readTimings(), shard)
			: mode === "memory"
				? tasks.filter((_, index) => index % shard[1] === shard[0] - 1)
				: tasks;

	if (shardTasks.length === 0) {
		throw new Error(
			`Shard ${shard[0]}/${shard[1]} has no tasks: ${tasks.length} task(s) for ${shard[1]} shard(s)`
		);
	}

	return shardTasks;
};

module.exports = benchmarkShardTasks;
