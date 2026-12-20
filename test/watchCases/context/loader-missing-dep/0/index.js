import exists from "./loader!";
import unrelated from "./unrelated";

it("invalidates an addMissingDependency loader only when the missing path appears", () => {
	const step = +WATCH_STEP;
	const runs = COMPILER.options.plugins[0].runs(STATS_JSON.hash, "loader.js");
	expect(typeof unrelated).toBe("number");
	if (step === 0) {
		// Initially the missing path doesn't exist.
		expect(exists).toBe(false);
	} else if (step === 1) {
		// Step 1 only edits an unrelated sibling — the loader must NOT
		// re-run; missing-existence stays `false`.
		expect(exists).toBe(false);
		expect(runs).toBe(0);
	} else if (step === 2) {
		// Step 2 creates `future.json` — the loader must re-run and now
		// observe the file.
		expect(exists).toBe(true);
		expect(runs).toBe(1);
	} else if (step === 3) {
		// Step 3 again only edits an unrelated sibling — loader cached.
		expect(exists).toBe(true);
		expect(runs).toBe(0);
	}
});
