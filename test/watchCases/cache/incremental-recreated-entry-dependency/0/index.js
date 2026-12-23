import { a } from "./a";

it("should keep the graph when a plugin adds an entry again with a new dependency", () => {
	expect(a).toBe(Number(WATCH_STEP));
});
