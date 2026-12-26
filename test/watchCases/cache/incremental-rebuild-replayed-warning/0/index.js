it("should run the code of this step", () =>
	import("./a").then(({ default: a }) => {
		expect(a).toBe(WATCH_STEP === "0" ? "a-0" : "a-1");
	}));
