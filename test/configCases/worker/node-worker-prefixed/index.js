import { Worker, Worker as PrefixedWorker } from "node:worker_threads";
import { Worker as BareWorker } from "worker_threads";

function getMessage(worker) {
	return new Promise((resolve, reject) => {
		worker.once("message", resolve);
		worker.once("error", reject);
	});
}

it("bundles a worker imported from node:worker_threads", async () => {
	const worker = new Worker(new URL("./worker.js", import.meta.url));
	expect(await getMessage(worker)).toBe(99);
});

it("bundles an aliased worker imported from node:worker_threads", async () => {
	const worker = new PrefixedWorker(new URL("./worker.js", import.meta.url));
	expect(await getMessage(worker)).toBe(99);
});

it("bundles a worker imported from worker_threads", async () => {
	const worker = new BareWorker(new URL("./worker.js", import.meta.url));
	expect(await getMessage(worker)).toBe(99);
});
