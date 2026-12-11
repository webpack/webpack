it("runs module workers even when output.module is false", async () => {
	let typeInitializers = 0;
	const workers = [
		new Worker(
			new URL("../universal-classic-worker/worker.js", import.meta.url),
			{
				__proto__: { type: "module" },
				name: "main",
				get name() {
					return "worker";
				}
			}
		),
		new Worker(
			new URL("../universal-classic-worker/worker.js", import.meta.url),
			{
				type: (++typeInitializers, "classic"),
				get type() {
					return "module";
				}
			}
		),
		((undefined) =>
			new Worker(
				new URL("../universal-classic-worker/worker.js", import.meta.url),
				{ type: "classic" }
			))("module")
	];
	try {
		expect(typeInitializers).toBe(1);
		for (const worker of workers) {
			const answer = await new Promise((resolve, reject) => {
				worker.onmessage = (event) => resolve(event.data);
				worker.onerror = reject;
				worker.postMessage(20);
			});
			expect(answer).toBe(42);
		}
	} finally {
		await Promise.all(workers.map((worker) => worker.terminate()));
	}
});
