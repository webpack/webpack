it("should use every configured setting", () => {
	expect(USED_FLAG).toBe(true);
	expect(require("aliased")).toBe("real");
	expect(require("external")).toBe("external");
	expect(require("./module.typed")).toBe("typed");
});

it("should not report the configuration again in a child compilation", () => {
	const [child] = __STATS__.children;

	expect(child.errors).toEqual([]);
	expect(child.warnings).toEqual([]);
	expect(child.children[0].errors).toEqual([]);
	expect(child.children[0].warnings).toEqual([]);
});
