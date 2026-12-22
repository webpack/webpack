it("should reject a call while the worker module fails to load", () => {
	expect(RESULT).toBe("rejected");
});
