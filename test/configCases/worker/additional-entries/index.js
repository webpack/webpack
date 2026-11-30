it("should run the entry from the additionalEntries hook in the worker, before the worker module", async () => {
	const worker = new Worker(new URL("./worker.js", import.meta.url));
	worker.postMessage("run");
	const result = await new Promise(resolve => {
		worker.onmessage = event => resolve(event.data);
	});
	// `injected.js` ran once, before `worker.js` was evaluated
	expect(result).toBe(1);
	await worker.terminate();
});
