import value from "./changing-file";
import unchanged from "./unchanged";

it("should count a module inside a concatenation once", () => {
	expect(value).toBe(Number(WATCH_STEP) + 1);
	expect(unchanged).toBe("unchanged");
	expect(STATS_JSON.warnings).toHaveLength(1);

	const { message } = STATS_JSON.warnings[0];

	expect(message).toMatch(/1 module is not cacheable/);
	expect(message).toMatch(/no-cache-loader\.js \(1 module\)/);

	if (WATCH_STEP === "1") {
		expect(message).toMatch(
			/1 of 3 modules were rebuilt although the cache was warm/
		);
	}
});
