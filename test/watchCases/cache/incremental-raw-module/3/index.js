import value from "./value";

it("should drop the ignored module once nothing imports it", () => {
	expect(value).toBe(Number(WATCH_STEP));
	expect(
		STATS_JSON.modules.some((module) => /\(ignored\)/.test(module.name))
	).toBe(false);
});
