import { parentPort, workerData } from "worker_threads";

export const api = { name: "exporting worker" };

if (workerData === "exporting") {
	parentPort.postMessage(api.name);
}
