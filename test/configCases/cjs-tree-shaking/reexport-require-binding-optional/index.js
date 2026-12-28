it("should keep a missing require in try optional when a nested function re-exports it", () => {
	expect(require("./assign").fallback).toBe(true);
	expect(require("./define-property").fallback).toBe(true);
});
