import { settings } from "./lib.cjs";

it("should follow the required module between an object and a namespace", () => {
	expect("port" in settings).toBe(true);
	expect("toString" in settings).toBe(WATCH_STEP !== "1");
	expect(settings.port).toBe(80);
});
