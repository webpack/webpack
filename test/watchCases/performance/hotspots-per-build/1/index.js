import value from "./value";

it("should report only this build's time, step 1", () => {
	expect(value).toBe(1);

	const hint = STATS_JSON.hints.find((entry) => /hotspots:/.test(entry.message));

	expect(hint).toBeDefined();

	const [, ms, runs] = /BurnPlugin \((\d+) ms over (\d+) runs?\)/.exec(
		hint.message
	);
	const { burned } = COMPILER.options.plugins.find(
		(plugin) => "burned" in plugin
	);

	expect(Number(ms)).toBeGreaterThanOrEqual(Math.floor(burned));
	// Its `compilation` and `afterSeal` taps run once per build; a carried-over
	// build doubles the count, which a stalled runner can't fake as time can.
	expect(Number(runs)).toBe(2);
});
