import { a } from "./a";

it("should reuse the graph when an entry module is removed", () => {
	expect(a).toBe(Number(WATCH_STEP));
});
