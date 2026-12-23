it("should leave the shared module out of the second runtime", () => {
	expect(__webpack_modules__["./shared.js"]).toBe(undefined);
});
