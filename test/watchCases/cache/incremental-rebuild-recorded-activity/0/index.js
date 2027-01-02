import { pick } from "./r";

it("should include what a kept module's imports reach now", () => {
	expect(pick()).toBe(WATCH_STEP === "2" || WATCH_STEP === "3" ? "y" : "x");
});
