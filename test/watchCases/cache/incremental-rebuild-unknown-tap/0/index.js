import { a } from "./a";

it("should run the edited code", () => {
	expect(a).toBe(Number(WATCH_STEP));
});
