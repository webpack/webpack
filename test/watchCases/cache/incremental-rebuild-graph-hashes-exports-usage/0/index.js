import { a } from "./a";
import b from "./b";

it("should export what a plugin marks used in a kept module", () => {
	expect(a + b).toBe(`ab-${WATCH_STEP}`);
	const source = require("fs").readFileSync(__filename, "utf8");
	const markedUsed = WATCH_STEP === "1" || WATCH_STEP === "2";
	expect(source.includes(`unused harmony export ${"y"}`)).toBe(!markedUsed);
});
