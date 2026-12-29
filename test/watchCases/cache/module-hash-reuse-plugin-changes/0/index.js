import "./hashed";
import "./dependency-hashed";
import other from "./other";

it("should hash again a kept module whose hash a plugin overrides", () => {
	expect(other).toBe(Number(WATCH_STEP));
});
