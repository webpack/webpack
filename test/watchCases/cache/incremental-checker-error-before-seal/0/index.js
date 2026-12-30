import checked from "./checked";
import value from "./value";

it("should rebuild the graph after a plugin error before seal", () => {
	expect(value).toBe({ 0: "0", 1: "1" }[WATCH_STEP] || "1");
	expect(checked).toBe({ 0: "problem", 1: "problem", 2: "fixed" }[WATCH_STEP] || "fixed again");
});
