import { a } from "./a";

it("should keep one probe per import an edit resolves again", () => {
	expect(a).toBe(Number(WATCH_STEP));
});
