import { value } from "./value";

it("should recover from a failed seal", () => {
	expect(value).toBe(Number(WATCH_STEP) + 1);
});
