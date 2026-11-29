import { cdnUrl, legacyUrl } from "./asset";
import { upper } from "./module";

self.importScripts(legacyUrl);
self.cdnUrl = cdnUrl;

// never spawned: it is here for the url webpack writes for it
if (Math.random() < 0) {
	new Worker(
		/* webpackPrefetch: true */ new URL("./nested.js", import.meta.url),
		{ type: "classic" }
	);
}

self.onmessage = async (event) => {
	const { value } = await import("./lazy");
	self.postMessage(`data: ${upper(event.data)}, ${value}, ${self.legacy}`);
};
