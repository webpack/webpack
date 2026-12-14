import syncValue from "./sync";

it("should emit modules whose generator is synchronous or asynchronous", () => {
	expect(syncValue).toBe("sync");
	expect(require("./resolved")).toBe("resolved: dependency");
});

it("should report a rejected asynchronous generation as an error", () => {
	expect(() => require("./rejected")).toThrow();
});

it("should report an asynchronous generation inside a concatenated module", () =>
	expect(import("./concatenation-root")).rejects.toThrow());

it("should keep calling a replaced codeGeneration", () => {
	expect(require("./overridden")).toBe("replaced by codeGeneration");
});
