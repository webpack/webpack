import { a } from "./a";

it("should split `shared.js` only where the chunks filter allows it", () => {
	expect(a).toBe(Number(WATCH_STEP));
	const split = STATS_JSON.chunks.some(
		(chunk) => chunk.names.indexOf("shared") >= 0
	);
	expect(split).toBe(WATCH_STEP === "0");
	return Promise.all([import("./lazy"), import("./other-lazy")]).then(
		([{ lazy }, { otherLazy }]) => {
			expect(lazy).toEqual([0]);
			expect(otherLazy).toEqual([0]);
		}
	);
});
