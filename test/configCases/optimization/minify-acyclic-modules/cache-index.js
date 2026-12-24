it("should keep the dead zone where a module reads the module cache", () =>
	Promise.all([import("./acyclic"), import("./cache")]).then(
		([{ describe }, { cache }]) => {
			expect(describe()).toBe("[acyclic label]2,4");
			expect(cache).toBe("object");
		}
	));
