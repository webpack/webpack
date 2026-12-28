// Both entries read this one module, so one generated source would have to serve
// two runtimes that disagree on the base.
export const addWorklet = (context) =>
	context.audioWorklet.addModule(new URL("./worklet.js", import.meta.url));
