it("should leave the System.register context undefined without a system library", () => {
	expect(typeof __system_context__).toBe("undefined");
});
