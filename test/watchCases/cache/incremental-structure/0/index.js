import { a } from "./a";
import c from "./c";
import other from "./other";
import picked from "./pick";
import switched from "./switch";

it("should run the edited code", () => {
	expect(a).toBe(Math.min(Number(WATCH_STEP), 5));
	expect(c).toBe(Number(WATCH_STEP) < 6 ? "directory" : "file");
	expect(other).toBe("other");
	expect(switched).toBe(Number(WATCH_STEP) < 7 ? "switch" : "switch to other");
	expect(picked).toBe(Number(WATCH_STEP) < 7 ? "switch" : "other");
	return import("./lazy").then(({ default: lazy }) => {
		expect(lazy).toBe("lazy");
	});
});
