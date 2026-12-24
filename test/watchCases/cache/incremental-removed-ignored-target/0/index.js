it("should follow the target once it is ignored", () => {
	const load = () => require("./star");
	if (WATCH_STEP === "0") {
		expect(Object.keys(load()).sort()).toEqual(["own", "x"]);
		return;
	}
	// an ignored import throws, as in a fresh build
	expect(load).toThrow(/Cannot find module '\.\/t'/);
});
