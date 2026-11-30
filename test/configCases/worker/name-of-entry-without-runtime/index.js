/**
 * @param {Worker} worker worker
 * @returns {Promise<string>} the first message of the worker
 */
const firstMessage = worker =>
	Promise.race([
		new Promise(resolve => {
			worker.onmessage = event => {
				resolve(event.data);
			};
		}),
		new Promise(resolve => {
			setTimeout(() => resolve("no message"), 5000);
		})
	]);

it("should run a worker named like the entry of its script when that entry has no runtime", async () => {
	const worker = new Worker(new URL("./worker.js", import.meta.url), {
		name: "worker"
	});
	expect(await firstMessage(worker)).toBe("shared value");
	await worker.terminate();
});

it("should run another worker of the same script and name", async () => {
	const worker = new Worker(new URL("./worker.js", import.meta.url), {
		name: "worker"
	});
	expect(await firstMessage(worker)).toBe("shared value");
	await worker.terminate();
});
