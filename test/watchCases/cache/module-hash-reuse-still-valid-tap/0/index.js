import { value } from "./kept";
import other from "./other";

it("should hash again a kept module a plugin's stillValidModule tap changes", () => {
	expect(other).toBe(Number(WATCH_STEP));
	expect(value).toBe(Number(WATCH_STEP) >= 2 ? WATCH_STEP : "0");
});
