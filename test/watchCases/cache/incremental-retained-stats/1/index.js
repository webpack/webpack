import { bar } from "./a.js";

it("should read the imported export", () => {
	expect(bar).toBe("bar");
});
