import { x } from "./full";
import { a } from "./outer";
import trigger from "./trigger";
import user from "./user";
import value from "./value";

it("should read the values of the current step", () => {
	expect(a).toBe("a");
	expect(x).toBe("x");
	expect(trigger).toBe(Number(WATCH_STEP) >= 4 ? "trigger 4" : "trigger 0");
	expect(user).toBe(Number(WATCH_STEP) >= 3 ? "none" : "c");
	expect(value).toBe(WATCH_STEP === "4" ? 3 : Number(WATCH_STEP));
});

it("should include the inner barrel modules something requests", () => {
	const modules = Object.keys(__webpack_modules__).filter((id) =>
		/inner[\\/][abc]\.js$/.test(id)
	);
	expect(modules.map((id) => id.slice(-4)).sort()).toEqual(
		{
			2: ["a.js", "b.js", "c.js"],
			3: ["a.js", "b.js"],
			4: ["a.js", "b.js"],
			5: ["a.js", "b.js"]
		}[WATCH_STEP] || ["a.js", "c.js"]
	);
});
