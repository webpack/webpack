function describe(run) {
	try {
		return run();
	} catch (error) {
		return (function (value) {
			return value instanceof Error;
		})(error)
			? error.message
			: "unknown";
	}
}
console.log(describe(() => 1));
console.log(
	describe(() => {
		throw new Error("boom");
	})
);
console.log(
	describe(() => {
		throw 1;
	})
);
