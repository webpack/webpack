self.onmessage = async (event) => {
	// a chunk of its own, loaded with `import()`
	const { format } = await import("./format.js");
	self.postMessage(format(event.data * 2));
};
