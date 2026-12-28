it("should only report the module that fails to build", () => {
	const loaded = import(/* webpackMode: "eager" */ "./consumer");
	return WATCH_STEP === "1"
		? expect(loaded).rejects.toThrow("Module parse failed")
		: expect(loaded.then(({ result }) => result)).resolves.toEqual([
				"known",
				`value ${WATCH_STEP}`
			]);
});
