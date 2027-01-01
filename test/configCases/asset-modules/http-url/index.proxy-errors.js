it("should report a proxy that refuses the connection", () => {
	expect(() => {
		require("http://login.test/resolve.js");
	}).toThrow();
	expect(() => {
		require("https://default-port.test/resolve.js");
	}).toThrow();
});
