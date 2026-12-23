import { other } from "./other";
import { picked } from "./picker";
import { selected } from "./selector";

it("should rebuild the graph when a kept resolution read a changed file", () => {
	expect(other).toBe(WATCH_STEP === "0" ? 0 : 1);
	expect(selected).toBe(WATCH_STEP === "2" ? "y" : "x");
	expect(picked).toBe(selected);
});
