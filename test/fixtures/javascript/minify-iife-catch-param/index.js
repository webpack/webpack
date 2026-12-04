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
function message(run) {
	try {
		return run();
	} catch (error) {
		return (function (value) {
			return typeof value === "object" && value !== null && "message" in value;
		})(error)
			? error.message
			: "unknown";
	}
}
console.log(
	message(() => {
		throw null;
	}),
	message(() => {
		throw new Error("boom");
	})
);
