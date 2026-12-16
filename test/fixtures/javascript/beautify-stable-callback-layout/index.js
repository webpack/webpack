it("should load the component from container", () => {
	return import("./App").then((App) => {
		App();
	});
});

stats.toString(
	/** @type {Options} */ ({
		all: false,
		errors: true,
		errorDetails: true,
		errorStacks: true
	})
);
