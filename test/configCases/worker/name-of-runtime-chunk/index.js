it("should not add the script of a worker named like the runtime chunk to that chunk", () => {
	expect(global.workerScriptRan).toBe(undefined);
});

if (global.neverSet) {
	new Worker(new URL("./worker.js", import.meta.url), { name: "runtime" });
}
