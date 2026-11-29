import valueA from "./loader-a!";
import valueB from "./loader-b!";
import unrelated from "./unrelated";

it("isolates re-runs to the loader whose context dir actually changed", () => {
	const step = +WATCH_STEP;
	const plugin = COMPILER.options.plugins[0];
	const runsA = plugin.runs(STATS_JSON.hash, "loader-a.js");
	const runsB = plugin.runs(STATS_JSON.hash, "loader-b.js");
	expect(Array.isArray(valueA)).toBe(true);
	expect(Array.isArray(valueB)).toBe(true);
	expect(typeof unrelated).toBe("number");
	if (step === 1) {
		// Step 1 only adds a file inside dir-a — loader-a re-runs, loader-b
		// stays cached.
		expect(runsA).toBe(1);
		expect(runsB).toBe(0);
	} else if (step === 2) {
		// Step 2 only adds a file inside dir-b — loader-b re-runs, loader-a
		// stays cached.
		expect(runsA).toBe(0);
		expect(runsB).toBe(1);
	} else if (step === 3) {
		// Step 3 only edits an unrelated sibling — neither loader re-runs.
		expect(runsA).toBe(0);
		expect(runsB).toBe(0);
	}
});
