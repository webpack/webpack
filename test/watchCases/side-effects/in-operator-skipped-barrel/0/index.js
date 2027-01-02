import { settings } from "./barrel.js";

it("should only see inherited keys on the object, not on its namespace", () => {
	expect("port" in settings).toBe(true);
	expect("toString" in settings).toBe(WATCH_STEP !== "1");
});
