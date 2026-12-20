import dep from "./dep";
import other from "./other";

it("should build", () => {
	expect(dep + other).toBe(WATCH_STEP === "0" ? "dep0" : "dep1");
});
