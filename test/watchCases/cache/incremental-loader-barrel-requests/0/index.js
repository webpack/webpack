import { a } from "./barrel";
import { used } from "./user";

it("should include only the barrel modules the importers request", () => {
	expect(a).toBe("a");
	expect(used).toEqual(WATCH_STEP === "1" ? ["a"] : ["a", "b"]);
	const modules = Object.keys(__webpack_modules__).filter((id) =>
		/barrel[\\/][ab]\.js$/.test(id)
	);
	expect(modules.map((id) => id.slice(-4)).sort()).toEqual(
		WATCH_STEP === "1" ? ["a.js"] : ["a.js", "b.js"]
	);
});
