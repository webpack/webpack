import { used } from "./classes";

it("should not include the superclass module of an unused derived class with a constructor", () => {
	expect(used).toBe("used");
	expect(__webpack_modules__["./base.js"]).not.toBeDefined();
});
