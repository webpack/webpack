// A classic worker stays a script, so it can call `importScripts()`.
const legacyWorker = new Worker(
	new URL("./legacy-worker.js", import.meta.url),
	{ name: "legacy", type: "classic" }
);
legacyWorker.onmessage = (event) => {
	console.log("legacy worker:", event.data);
};
legacyWorker.postMessage(21);

// The comment turns this one call into a module worker again, which can load
// its lazy chunks with `import()`.
const moduleWorker = new Worker(
	/* webpackClassicWorker: "module" */
	new URL("./module-worker.js", import.meta.url),
	{ name: "module", type: "classic" }
);
moduleWorker.onmessage = (event) => {
	console.log("module worker:", event.data);
};
moduleWorker.postMessage(21);
