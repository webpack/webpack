import value from "./value";

it("rebuilds once that import resumes on the build it outlived", () => {
	expect(value).toBe(1);
});
