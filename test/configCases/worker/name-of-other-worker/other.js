import { Worker } from "worker_threads";

export const createWorkerA = () =>
	new Worker(new URL("./worker-a.js", import.meta.url), { name: "shared" });
