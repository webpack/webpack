import data from "./data";
import x from "./lib/x";

it("should build while an `afterDone` tap invalidates", () => {
	expect(data).toBe("1");
	expect(x).toBe("x");
	// the build `afterDone` started may still run, step 3 reads its reason
});
