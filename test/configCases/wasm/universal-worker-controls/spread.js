it("allows a later spread to select module worker loading", async () => {
	/** @type {{ type: WorkerType }} */
	const options = JSON.parse('{"type":"module"}');
	const worker = new Worker(
		new URL("../universal-classic-worker/worker.js", import.meta.url),
		{ type: "classic", ...options }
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
