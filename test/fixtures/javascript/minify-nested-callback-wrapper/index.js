const trace = (label, callback) => callback();
trace("outer", () => {
	console.log({ value: trace("inner", () => Math.abs(-7)) });
});
