import value from "virtual-target";
import selected from "./selector.js";

it("should resolve the request the selector picks", () => {
	expect(selected).toBe(WATCH_STEP === "0" ? "x" : "y");
	expect(value).toBe(selected);
});
