globalThis.runDerived = function (value, producer) {
	try {
		console.log("numeric", value * (!producer() + 1));
	} catch (error) {
		console.log("numeric-error", error.name, error.message);
	}
	return !producer();
};
