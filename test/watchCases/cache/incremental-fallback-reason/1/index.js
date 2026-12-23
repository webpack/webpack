import { a } from "./a";

it("should rebuild with the changed files", () => {
	expect(a).toBe(Number(WATCH_STEP) + 1);
});
