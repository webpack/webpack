import { Worker as NodeWorker } from "worker_threads";

it("runs universal Wasm in an imported Node worker", async () => {
	const worker = new NodeWorker(new URL("./node-worker.js", import.meta.url), {
		type: "classic"
	});
	try {
		const answer = await new Promise((resolve, reject) => {
			worker.once("message", resolve);
			worker.once("error", reject);
		});
		expect(answer).toBe(42);
	} finally {
		await worker.terminate();
	}
});

it("runs universal Wasm in a global worker on Node", async () => {
	const worker = new Worker(new URL("./node-worker.js", import.meta.url), {
		type: "classic"
	});
	try {
		const answer = await new Promise((resolve, reject) => {
			worker.once("message", resolve);
			worker.once("error", reject);
		});
		expect(answer).toBe(42);
	} finally {
		await worker.terminate();
	}
});
