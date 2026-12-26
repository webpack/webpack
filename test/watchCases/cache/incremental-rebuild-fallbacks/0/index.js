import { a } from "./a";
import { f } from "./m";

it("should run the edited code with the chunks it needs", () => {
	expect(a).toBe(WATCH_STEP < 5 ? (WATCH_STEP < 1 ? 0 : 1) : 5);
	expect(f).toBe(1);
	const shared = [WATCH_STEP < 2 ? 0 : WATCH_STEP < 3 ? 20 : 30];
	const value = WATCH_STEP < 6 ? "short" : "too long to inline";
	return Promise.all([import("./lazy"), import("./other-lazy")]).then(
		([{ lazy, lazyValue }, { otherLazy }]) => {
			expect(lazy).toEqual(shared);
			expect(otherLazy).toEqual(shared);
			expect(lazyValue).toBe(value);
		}
	);
});
