export const startLegacy = () =>
	new Worker(new URL("./worker.js?legacy", import.meta.url), {
		type: "classic"
	});
