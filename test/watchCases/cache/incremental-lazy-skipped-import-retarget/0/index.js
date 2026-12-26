import { a } from "./wrap";
import value from "./value";

it("should connect the skipped import to the new target", () => {
	expect(a).toBe("a");
	expect(value).toBe(`value${WATCH_STEP}`);
	// requested once `lib` skipped the import of `b.js`, which seal connects
	return import("./slow-loader!./late").then(({ b }) => {
		expect(b).toBe(WATCH_STEP === "0" ? "b" : `b${WATCH_STEP}`);
	});
});
