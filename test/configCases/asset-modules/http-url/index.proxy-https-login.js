it("should not send a login to a proxy that should be encrypted", () => {
	expect(() => {
		require("http://login.test/resolve.js");
	}).toThrow();
});
