import value from "virtual-target";
import step from "./step.js";

it("should ask the factory again when it resolves on every build", () => {
	expect(step).toBe(WATCH_STEP);
	expect(value).toBe(WATCH_STEP === "0" ? "x" : "y");
});
