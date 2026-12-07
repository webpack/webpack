import { used } from "./config";
import { other } from "./not-annotations";

it("should accept text after a pure annotation", () => {
	expect(used).toBe("used");
	expect(__webpack_modules__["./defaults.js"]).not.toBeDefined();
	expect(__webpack_modules__["./factory.js"]).not.toBeDefined();
});

it("should not treat comments that mention __PURE__ as annotations", () => {
	expect(other).toBe("other");
	expect(__webpack_modules__["./mentioned.js"]).toBeDefined();
	expect(__webpack_modules__["./joined.js"]).toBeDefined();
	expect(__webpack_modules__["./unprefixed.js"]).toBeDefined();
});
