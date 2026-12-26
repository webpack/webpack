const result = require("./a.txt");

it("runs the loader on a worker thread", () => {
	expect(result.value).toBe("step-0");
	if (THREADS) expect(result.threadId).toBeGreaterThan(0);
	expect(result.loads).toBe(1);
	expect(result.jobs).toBeGreaterThan(0);
	STATE.threadId = result.threadId;
	STATE.jobs = result.jobs;
});
