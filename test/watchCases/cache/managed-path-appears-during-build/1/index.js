import { bar } from "foo";

it("should resolve the managed package created during the rebuild", () => {
	expect(bar).toBe(WATCH_STEP === "0" ? "bar" : "inner-bar");
});

// The entry edit triggers the build that creates the nested package.
