globalThis.f = function (value) {
	const identity = (x) => x;
	return value * (identity((n) => n + 1)?.(1) - 1);
};
console.log("after");
