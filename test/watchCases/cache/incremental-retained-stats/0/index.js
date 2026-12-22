import { foo } from "./a.js";

it("should read the imported export", () => {
	expect(foo).toBe("foo");
});
