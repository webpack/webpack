import { a } from "./barrel";
import value from "./value";

it("should read the export a plugin makes the import request", () => {
	expect(a).toBe(WATCH_STEP === "0" ? "a" : "c");
	expect(value).toBe(Number(WATCH_STEP));
});
