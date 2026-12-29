import { value } from "./stable";
import other from "./other";

it("should hash again a kept module whose plugin dependency reads the build", () => {
	expect(other).toBe(Number(WATCH_STEP));
	expect(value).toBe(WATCH_STEP);
});
