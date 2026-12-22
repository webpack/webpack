it("should rebuild once a file is removed while a build is running", () => {
	expect(require("./a")).toBe(Number(WATCH_STEP) + 1);
	if (WATCH_STEP === "0") {
		expect(require("./b")).toBe("b");
	} else {
		expect(() => require("./b")).toThrow("Cannot find module './b'");
	}
});
