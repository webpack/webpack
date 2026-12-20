it("should not take content its lockfile entry does not hold unless upgrading", () => {
	expect(() => {
		require("http://localhost:9990/resolve.js?changed");
	}).toThrow();
});
