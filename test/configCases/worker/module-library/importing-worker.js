import { parentPort } from "worker_threads";
import { api } from "./exporting-worker";

export { api };

parentPort.postMessage(`importing ${api.name}`);
