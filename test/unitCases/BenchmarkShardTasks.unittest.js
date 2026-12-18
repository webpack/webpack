"use strict";

// `BenchmarkTestCases.benchmark.mjs` runs the benchmarks on load, so its shard
// selection is unit-tested through its helper.

const benchmarkShardTasks = require("../helpers/benchmarkShardTasks");

/**
 * @param {string} task a task
 * @returns {string} its id
 */
const getId = (task) => task;

/**
 * @returns {Record<string, number>} no timings
 */
const noTimings = () => {
	throw new Error("timings are read only under simulation");
};

describe("benchmarkShardTasks", () => {
	const tasks = ["a", "b", "c"];

	it("deals tasks round-robin in memory mode", () => {
		expect(
			benchmarkShardTasks(tasks, [1, 2], "memory", getId, noTimings)
		).toEqual(["a", "c"]);
		expect(
			benchmarkShardTasks(tasks, [2, 2], "memory", getId, noTimings)
		).toEqual(["b"]);
	});

	it("runs every task in the other modes", () => {
		expect(
			benchmarkShardTasks(tasks, [2, 4], "walltime", getId, noTimings)
		).toEqual(tasks);
	});

	it("balances shards by measured time in simulation mode", () => {
		const timings = () => ({ a: 10, b: 4, c: 5 });
		expect(
			benchmarkShardTasks(tasks, [1, 2], "simulation", getId, timings)
		).toEqual(["a"]);
		expect(
			benchmarkShardTasks(tasks, [2, 2], "simulation", getId, timings)
		).toEqual(["b", "c"]);
	});

	it("gives a task with no timing the median one", () => {
		const timings = () => ({ a: 1, b: 2, c: 9 });
		expect(
			benchmarkShardTasks(
				["a", "b", "c", "d"],
				[2, 2],
				"simulation",
				getId,
				timings
			)
		).toEqual(["a", "b", "d"]);
	});

	it.each(["memory", "simulation"])(
		"throws when a %s shard gets no tasks",
		(mode) => {
			expect(() =>
				benchmarkShardTasks(tasks, [4, 4], mode, getId, () => ({}))
			).toThrow("Shard 4/4 has no tasks: 3 task(s) for 4 shard(s)");
		}
	);
});
