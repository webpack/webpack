import { method, nested } from "./env.js";

it("should not restore a method under its previous name", () => {
	expect(method.name).toBe(`step${WATCH_STEP}`);
	expect(nested.method.name).toBe(`step${WATCH_STEP}`);
});
