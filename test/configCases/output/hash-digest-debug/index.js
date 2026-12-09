it("builds with a digest that the debug hash ignores", () => {
	expect(__webpack_hash__).toMatch(/^407765627061636b/);
});
