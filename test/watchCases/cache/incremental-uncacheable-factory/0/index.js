import picked from "./picked";
import value from "./unrelated";

it("should resolve the uncacheable request again in each build", () => {
	expect(value).toBe(Number(WATCH_STEP));
	expect(picked).toBe(WATCH_STEP === "2" ? "picked-2" : "picked");
});
