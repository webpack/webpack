import { a } from "./a";

it("should run only the startup modules of this step", () => {
	expect(a).toBe(Number(WATCH_STEP));
	// `side.js` starts with the entry in step 0 and is only included in step 1
	expect(global.incrementalEntryKindsSide).toBe("0");
});
