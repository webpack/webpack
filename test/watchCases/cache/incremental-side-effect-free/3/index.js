import { a, c, local } from "./barrel";
import value from "./value";

it("should read the barrel exports the current step imports", () => {
	expect(a).toBe("a");
	expect(local).toBe("local");
	expect(c).toBe("c");
	expect(value).toBe({ 0: 0, 1: 1, 2: 1, 3: 1, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }[WATCH_STEP]);
});

it("should include only the barrel modules an importer requests", () => {
	const modules = Object.keys(__webpack_modules__).filter((id) =>
		/barrel[\\/][abc]\.js$/.test(id)
	);
	expect(modules.map((id) => id.slice(-4)).sort()).toEqual(
		{
			0: ["a.js", "b.js"],
			1: ["a.js", "b.js"],
			2: ["a.js", "b.js", "c.js"],
			6: ["a.js", "b.js", "c.js"],
			7: ["a.js", "b.js", "c.js"],
			8: ["a.js", "b.js", "c.js"],
			9: ["a.js", "b.js", "c.js"]
		}[WATCH_STEP] || ["a.js", "c.js"]
	);
});

it("should include the nested barrel modules only while an importer reaches them", () => {
	const modules = Object.keys(__webpack_modules__).filter((id) =>
		/nested[\\/]\w+\.js$/.test(id)
	);
	expect(modules.map((id) => id.replace(/^.*nested[\\/]/, "")).sort()).toEqual(
		WATCH_STEP === "8" ? ["x.js"] : []
	);
});
