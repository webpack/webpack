// One chunk for both entries, so its runtime spans bases that disagree.
export const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));
