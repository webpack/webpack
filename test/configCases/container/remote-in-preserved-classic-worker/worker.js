onmessage = async event => {
	try {
		const remote = await require("remote");
		const factory = await remote.get("./module");
		const { upper } = factory();
		postMessage(`data: ${upper(event.data)}`);
	} catch (err) {
		postMessage(`error: ${err.name} ${err.type}`);
	}
};
