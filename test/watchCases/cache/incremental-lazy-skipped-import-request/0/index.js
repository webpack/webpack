import { a } from "./wrap";
import value from "./value";

it("should connect the import a kept barrel skipped", () => {
	expect(a).toBe("a");
	expect(value).toBe(WATCH_STEP === "0" ? "value0" : `value${WATCH_STEP}b`);
});
