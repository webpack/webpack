import { parentPort } from "worker_threads";

export const unused = {};
export default unused;

parentPort.postMessage("unused worker");
