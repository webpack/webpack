((callback) => {
	const result = console.log("always");
	callback?.(result);
})(JSON.parse("null"));
