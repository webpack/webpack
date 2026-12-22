import { value } from "./value";

it("should rebuild the changed entry", () => {
	expect(value + Number(WATCH_STEP)).toBe(2);
});
