it("should report a bare specifier no package matches", () => {
	expect(() => import.meta.resolve("missing-pkg")).toThrow();
});
