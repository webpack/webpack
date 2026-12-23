import { a } from "./a";
import { b } from "./b";

// lazy, so a step where `./c` doesn't resolve still runs the test
const loadC = () => require("./c");
// `./c` resolves to this kept module once `c.js` is removed
const loadJson = () => require("./c.json");

it("should reuse the graph when files are removed", () => {
	expect(a).toBe(WATCH_STEP === "0" ? 0 : 1);
	expect(b).toBe(WATCH_STEP === "0" ? "b d" : undefined);
	const expected = { 0: "c.js", 1: "c.js", 2: "c.json", 4: "c.js again" }[WATCH_STEP];
	if (expected === undefined) expect(loadC).toThrow(/Cannot find module/);
	else expect(loadC().default).toBe(expected);
	if (Number(WATCH_STEP) >= 3) expect(loadJson).toThrow(/Cannot find module/);
	else expect(loadJson().default).toBe("c.json");
});
