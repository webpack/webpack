import syncValue from "./sync";

it("should build modules whose parser is synchronous or asynchronous", () => {
	expect(syncValue).toBe("sync");
	expect(require("./resolved")).toBe("resolved: dependency");
});

it("should report a rejected asynchronous parse as a parse error", () => {
	expect(() => require("./rejected")).toThrow(
		/Module parse failed: async parse boom/
	);
});
