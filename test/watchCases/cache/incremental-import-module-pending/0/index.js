import generated from "./gen";
import run from "./run";

it("should run a kept module once its imports resolved again", () => {
	const value = { 0: "value", 1: "json", 2: "json" }[WATCH_STEP];
	expect(run).toBe(`run ${value}`);
	expect(generated).toBe(WATCH_STEP === "0" ? "script" : `run ${value}`);
});
