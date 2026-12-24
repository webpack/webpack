import value from "./importer";

it("should require a target by the id it has in this build", () => {
	expect(value).toBe(42);
});
