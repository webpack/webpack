it("runs universal Wasm in a module worker", async () => {
	const worker = new Worker(
		new URL("../universal-classic-worker/worker.js", import.meta.url),
		{ type: "module" }
	);
	try {
		const answer = await new Promise((resolve, reject) => {
			worker.onmessage = (event) => resolve(event.data);
			worker.onerror = reject;
			worker.postMessage(20);
		});
		expect(answer).toBe(42);
	} finally {
		await worker.terminate();
	}
});
