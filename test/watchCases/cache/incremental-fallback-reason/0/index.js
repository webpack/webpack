import { a } from "./a";
import { b } from "./b";

it("should rebuild with the changed files", () => {
	expect(a).toBe(Number(WATCH_STEP) + 1);
	expect(b).toBe(Math.min(Number(WATCH_STEP) + 1, 2));
});
