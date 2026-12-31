it("should use every configured setting", () => {
	expect(USED_FLAG).toBe(true);
	expect(require("aliased")).toBe("real");
	expect(require("external")).toBe("external");
	expect(require("./module.typed")).toBe("typed");
});

it("should not report the configuration again in a child compilation", () => {
	expect(__STATS__.children).toHaveLength(1);
	expect(__STATS__.children[0].warnings).toEqual([]);
});
