import "./style.css";
import value from "./value";

it("should reuse the module graph with extracted css", () => {
	expect(value).toBe(WATCH_STEP === "0" || WATCH_STEP === "1" ? "value0" : "value2");
});
