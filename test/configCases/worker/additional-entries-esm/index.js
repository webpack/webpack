it("should run the entries from the additionalEntries hook in the worker, before the worker module", async () => {
	const worker = new Worker(new URL("./worker.js", import.meta.url));
	worker.postMessage("run");
	const result = await new Promise(resolve => {
		worker.onmessage = event => resolve(event.data);
	});
	// both injected entries ran once, before `worker.js` was evaluated
	expect(result).toEqual([1, true]);
	await worker.terminate();
});
