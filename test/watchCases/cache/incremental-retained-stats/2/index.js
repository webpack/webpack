import { b } from "./b.js";

it("should read the imported export", () => {
	expect(b).toBe("b");
});
