import value from "./loader!";
import unrelated from "./unrelated";

it("only re-runs an addDependency loader when the tracked file actually changes", () => {
	const step = +WATCH_STEP;
	const runs = COMPILER.options.plugins[0].runs(STATS_JSON.hash, "loader.js");
	expect(value).toBe(step < 2 ? "first" : "second");
	expect(typeof unrelated).toBe("number");
	if (step === 1) {
		// Step 1 modifies an unrelated sibling. The tracked.txt file is
		// unchanged so the loader's cached output must be reused.
		expect(runs).toBe(0);
	} else if (step === 2) {
		// Step 2 modifies tracked.txt itself, which must re-run the loader.
		expect(runs).toBe(1);
	}
});
