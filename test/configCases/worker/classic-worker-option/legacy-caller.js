export const startLegacy = () =>
	new Worker(
		/* webpackChunkName: "legacy" */
		new URL("./worker.js?legacy", import.meta.url),
		{ type: "classic" }
	);

export const startLegacyAsModule = () =>
	new Worker(
		/* webpackChunkName: "legacy-as-module", webpackClassicWorker: "module" */
		new URL("./worker.js?legacy-as-module", import.meta.url),
		{ type: "classic" }
	);
