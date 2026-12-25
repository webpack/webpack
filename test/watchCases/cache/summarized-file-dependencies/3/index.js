import value from "./loader!";

it("should stop counting the dependencies of a removed module", () => {
	expect(value).toBe("b-2");
});
