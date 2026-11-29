// `legacy-lib.js` is a plain script that defines `self.double`.
self.importScripts(new URL("./legacy-lib.js", import.meta.url).href);

self.onmessage = async (event) => {
	// bundled into this worker: a classic worker loads no chunks
	const { format } = await import("./format.js");
	self.postMessage(format(self.double(event.data)));
};
