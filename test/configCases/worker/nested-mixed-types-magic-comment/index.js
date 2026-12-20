const run = (worker) =>
	new Promise((resolve) => {
		worker.onmessage = (event) => {
			resolve(event.data);
			worker.terminate();
		};
		worker.postMessage("start");
	});

// The chain each worker reports: its name, the type it started as and the
// value of its lazy chunk. WORKER_TYPES is "original" where every worker keeps
// the type it was created with.
const expected = (names) =>
	names
		.map(
			([name, level]) =>
				`${name}[${
					WORKER_TYPES === "original" ? name.split("-")[0] : WORKER_TYPES
				}](${level})`
		)
		.join(" > ");

it("should run a module worker that creates a classic worker that creates a module worker", async () => {
	const worker = new Worker(new URL("./module-outer.js", import.meta.url), {
		type: "module"
	});
	expect(await run(worker)).toBe(
		expected([
			["module-outer", "outer"],
			["classic-middle", "middle"],
			["module-inner", "inner"]
		])
	);
});

it("should run a classic worker that creates a module worker that creates a classic worker", async () => {
	const worker = new Worker(/* webpackClassicWorker: "preserve" */ new URL("./classic-outer.js", import.meta.url), {
		type: "classic"
	});
	expect(await run(worker)).toBe(
		expected([
			["classic-outer", "outer"],
			["module-middle", "middle"],
			["classic-inner", "inner"]
		])
	);
});
