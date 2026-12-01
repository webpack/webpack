import { Worker } from "worker_threads";
import { createWorkerA } from "./other";

/**
 * @param {Worker} worker worker
 * @returns {Promise<string[]>} messages the worker posted until it exited
 */
const collect = worker =>
	new Promise((resolve, reject) => {
		const messages = [];
		worker.on("message", message => messages.push(message));
		worker.on("error", reject);
		worker.on("exit", () => resolve(messages));
	});

it("should run only its own script in a worker named like another worker", async () => {
	const first = collect(
		new Worker(new URL("./worker-a.js", import.meta.url), { name: "shared" })
	);
	const second = collect(
		new Worker(new URL("./worker-b.js", import.meta.url), { name: "shared" })
	);
	expect(await first).toEqual(["a"]);
	expect(await second).toEqual(["b"]);
});

it("should share the entrypoint of a worker created with its name in another module", async () => {
	expect(await collect(createWorkerA())).toEqual(["a"]);
	const chunksOfA = __STATS__.chunks.filter(chunk =>
		chunk.modules.some(module => module.name.startsWith("./worker-a.js"))
	);
	expect(chunksOfA.map(chunk => chunk.names)).toEqual([["shared"]]);
});
