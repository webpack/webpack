import value from "./value.js?one";
import "./stable.js";

it("should read the current dependency", () => {
	expect(value).toBe(WATCH_STEP === "1" ? "new" : "old");
});
