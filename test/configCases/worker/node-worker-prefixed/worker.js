import { parentPort } from "node:worker_threads";
import { value } from "./value.js";

parentPort.postMessage(value);
