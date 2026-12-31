import generated from "./generated.txt";
import other from "./other.txt";
import run from "./run";

it("should run a kept module with the targets its imports resolve to now", () => {
	const value = { 0: "value", 1: "json", 2: "alternate" }[WATCH_STEP];
	expect(run).toBe(`run ${value}`);
	expect(generated).toBe(`run ${value}`);
	expect(other).toBe(`run ${value}`);
});
