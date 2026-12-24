import * as style from "./a.module.css";

it("should export the names a transitively composed module composes now", () => {
	expect(style.a).toBe(WATCH_STEP === "0" ? "a b c" : "a b c d");
});
