import { flagged } from "./barrel";

it("should skip a CommonJS barrel for a read of a flagged object", () => {
	expect(flagged.a).toBe(1);
	expect(__webpack_modules__["./flagged.js"]).toBeDefined();
	expect(__webpack_modules__["./barrel.js"]).toBeUndefined();
});
