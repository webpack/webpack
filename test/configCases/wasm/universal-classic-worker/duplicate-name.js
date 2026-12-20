new Worker(new URL("./worker.js", import.meta.url), {
	type: "classic",
	name: "first",
	// eslint-disable-next-line no-dupe-keys
	name: "second"
});
