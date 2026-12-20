import { value } from "./value";
import { start } from "./spawn";

it("should rebuild only the changed module", () => {
	expect(value).toBe(Number(WATCH_STEP) + 1);
	expect(typeof start).toBe("function");
});
