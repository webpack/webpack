import value from "./importer";

it("should resolve again after the package changed unwatched", () => {
	expect(value).toBe("b");
});
