import { id } from "./a";

it("should name modules by their path", () => {
	expect(id).toBe("./a.js");
});
