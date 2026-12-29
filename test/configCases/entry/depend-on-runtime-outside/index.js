import base from "./base";

it("should load a runtime emitted beside the output directory", () => {
	expect(base.name).toBe("base");
});
