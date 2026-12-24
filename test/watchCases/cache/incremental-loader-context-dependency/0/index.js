import pick from "./pick";
import { count } from "./data";

it("should resolve again a request chosen by a changed directory", () => {
	expect(count).toBe(WATCH_STEP === "0" ? 1 : 2);
	expect(pick).toBe(WATCH_STEP === "0" ? "b" : "a");
});
