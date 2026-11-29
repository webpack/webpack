import files from "./loader!";
import unrelated from "./unrelated";

it("re-runs an addContextDependency loader on add/delete inside the dir but not on unrelated edits", () => {
	const step = +WATCH_STEP;
	const runs = COMPILER.options.plugins[0].runs(STATS_JSON.hash, "loader.js");
	expect(typeof unrelated).toBe("number");
	if (step === 0) {
		expect(files).toEqual(["a.txt"]);
	} else if (step === 1) {
		// Step 1 adds a new file inside `directory/` — loader must re-run
		// and observe the new file.
		expect(files).toEqual(["a.txt", "b.txt"]);
		expect(runs).toBe(1);
	} else if (step === 2) {
		// Step 2 only edits an unrelated sibling — loader must NOT re-run
		// (the bug from #16886 was a spurious re-run here).
		expect(files).toEqual(["a.txt", "b.txt"]);
		expect(runs).toBe(0);
	} else if (step === 3) {
		// Step 3 deletes b.txt — loader must re-run.
		expect(files).toEqual(["a.txt"]);
		expect(runs).toBe(1);
	}
});
