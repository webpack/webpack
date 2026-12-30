import generated from "./generated.txt";

it("should issue what only a loader loaded from the module it loaded it for", () => {
	expect(generated).toBe("run 1");
});
