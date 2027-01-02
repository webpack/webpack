import value from "amd-external";

it("should load the external through the container", () => {
	expect(value).toBe("amd-module");
});
