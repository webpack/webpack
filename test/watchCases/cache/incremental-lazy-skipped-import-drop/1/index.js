import { a } from "./wrap";
import value from "./value";

it("should drop the module only a removed import requested", () => {
	expect(a).toBe("a");
	expect(value).toBe(`value${WATCH_STEP}`);
});
