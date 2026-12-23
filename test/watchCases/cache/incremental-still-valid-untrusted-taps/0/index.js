import { a } from "./barrel";
import value from "./value";

it("should read the export a plugin makes the import request", () => {
	expect(a).toBe({ 0: "a", 1: "c", 2: "b" }[WATCH_STEP]);
	expect(value).toBe(Number(WATCH_STEP));
});
