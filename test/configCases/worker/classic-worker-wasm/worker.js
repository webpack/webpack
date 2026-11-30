import { add } from "./wasm.wat";

self.onmessage = (event) => {
	self.postMessage(add(event.data, 22));
};
