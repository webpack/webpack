import value from "./loader!";
import unrelated from "./unrelated";

it("only re-runs an addContextDependency loader when the context dir actually changes", () => {
	const step = +WATCH_STEP;
	const runs = COMPILER.options.plugins[0].runs(STATS_JSON.hash, "loader.js");
	expect(Array.isArray(value)).toBe(true);
	expect(typeof unrelated).toBe("number");
	if (step === 1 || step === 2 || step === 4) {
		// Steps 1, 2 and 4 only modify an unrelated sibling file. The loader's
		// context dependency `directory/` is unchanged, so the cached output
		// must be reused.
		expect(runs).toBe(0);
	} else if (step === 3) {
		// Step 3 actually adds a new file inside `directory/`, which should
		// re-run the loader.
		expect(runs).toBe(1);
	}
});
