onmessage = (event) => {
	import(/* webpackChunkName: "worker a%41 b" */ "./value?worker").then(
		(module) => {
			postMessage(`${event.data} ${module.default}`);
		}
	);
};
