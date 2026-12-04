it("gives the thread's loader context the dependencies its resolves record", () => {
	expect(require("./value")).toEqual({
		seen: true,
		missing: true,
		cleared: true
	});
});
