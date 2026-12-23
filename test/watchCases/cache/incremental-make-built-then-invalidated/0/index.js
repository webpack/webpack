import { a } from "./a";
import * as b from "./b";

it("should build a kept module a make tap invalidated", () => {
	// `b.js` exports `c` from step 1 on
	const key = "c";
	expect(a).toBe(Number(WATCH_STEP));
	expect(b.b).toBe(0);
	expect(b[key]).toBe(WATCH_STEP === "1" ? "c" : undefined);
});
