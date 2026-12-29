import { early as lateStarEarly, late as lateStarLate } from "./late-observer";
import { early, late } from "./observer";

const all = { missing: false, own: true, parse: true };

it("should see a name during an import cycle", () => {
	expect(early).toEqual(all);
	expect(lateStarEarly.missing).toBe(false);
});

it("should see a name added after the observer ran in an import cycle", () => {
	expect(late()).toEqual(all);
	expect(lateStarLate()).toEqual(all);
});
