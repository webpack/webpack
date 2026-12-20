navigator.serviceWorker.register(new URL("./source-worker.js", import.meta.url), {
	type: "classic"
});
