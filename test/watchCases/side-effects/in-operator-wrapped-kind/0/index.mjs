import { settings } from "./lib.cjs";

it("should follow the kind of a module behind an unchanged CommonJS wrapper", () => {
	expect("port" in settings).toBe(true);
	expect("toString" in settings).toBe(WATCH_STEP !== "1");
});
