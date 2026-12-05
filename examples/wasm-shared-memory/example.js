import { memory } from "./memory.js";
import { get } from "./counter.wasm";

const worker = new Worker(new URL("./worker.js", import.meta.url));

worker.addEventListener("message", () => {
	// The worker wrote 42 through its own instance of counter.wasm
	console.log(get());
});
worker.postMessage(memory);
