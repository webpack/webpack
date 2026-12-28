// One module in both runtimes: each decides on its own whether a url can be baked.
export const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL("./worker.js", import.meta.url), { type: "module" }));
