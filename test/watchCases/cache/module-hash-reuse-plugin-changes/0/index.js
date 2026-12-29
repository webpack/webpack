import { value } from "./kept";
import "./hashed";
import other from "./other";

it("should hash again a kept module a plugin changes after its build", () => {
	expect(other).toBe(Number(WATCH_STEP));
	expect(value).toBe(Number(WATCH_STEP) >= 2 ? WATCH_STEP : "0");
});
