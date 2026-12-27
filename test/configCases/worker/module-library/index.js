import { Worker, parentPort } from "worker_threads";
import { count, increment } from "./counter";

export { api } from "./exporting-worker";
export { count };

const ask = (worker) =>
	new Promise((resolve, reject) => {
		worker.once("message", resolve);
		worker.once("error", reject);
	}).finally(() => worker.terminate());

// Not `isMainThread`: the suite may itself run in a worker thread
if (typeof it === "function") {
	it("should start a worker with an export only the library uses", async () => {
		const worker = new Worker(
			new URL("./exporting-worker.js", import.meta.url),
			{ workerData: "exporting" }
		);

		expect(await ask(worker)).toBe("exporting worker");
	});

	it("should start a worker with an export nothing uses", async () => {
		const worker = new Worker(new URL("./unused-worker.js", import.meta.url));

		expect(await ask(worker)).toBe("unused worker");
	});

	it("should start a worker that imports another worker's entry", async () => {
		const worker = new Worker(
			new URL("./importing-worker.js", import.meta.url)
		);

		expect(await ask(worker)).toBe("importing exporting worker");
	});

	it("should start the library itself as a worker", async () => {
		const worker = new Worker(new URL("./index.js", import.meta.url));

		expect(await ask(worker)).toBe(1);
	});
} else {
	increment();
	parentPort.postMessage(count);
}
