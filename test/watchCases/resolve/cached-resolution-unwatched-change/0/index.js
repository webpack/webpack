import value from "./importer";

it("should use the package entry", () => {
	expect(value).toBe("a");
});
