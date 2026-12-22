import { a } from "./barrel";
import trigger from "./trigger";
import value from "./value";

it("should read the values of the current step, from a changed importer", () => {
	expect(a).toBe("a");
	expect(trigger).toBe(Number(WATCH_STEP) < 2 ? "trigger 0" : "trigger 2");
	expect(value).toBe({ 2: 1, 8: 7 }[WATCH_STEP] || Number(WATCH_STEP));
});

it("should include the barrel modules something requests", () => {
	const modules = Object.keys(__webpack_modules__).filter((id) =>
		/barrel[\\/][abc]\.js$/.test(id)
	);
	expect(modules.map((id) => id.slice(-4)).sort()).toEqual(
		{
			3: ["a.js", "b.js"],
			5: ["a.js", "b.js"],
			6: ["a.js", "b.js", "c.js"],
			7: ["a.js", "b.js", "c.js"],
			8: ["a.js", "b.js", "c.js"],
			9: ["a.js", "b.js", "c.js"]
		}[WATCH_STEP] || ["a.js"]
	);
});
