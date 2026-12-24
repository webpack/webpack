import { b } from "./b";
import { data } from "./data";

it("should resolve again a request whose missing path appeared", () => {
	expect(b).toBe(WATCH_STEP === "0" ? "b.js" : "b");
	expect(data).toBe(WATCH_STEP === "0" ? "missing" : "found");
});
