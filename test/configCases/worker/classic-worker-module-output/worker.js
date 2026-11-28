import { upper } from "./module";

self.importScripts("legacy.js");

self.onmessage = async (event) => {
	const { value } = await import("./lazy");
	self.postMessage(`data: ${upper(event.data)}, ${value}, ${self.legacy}`);
};
