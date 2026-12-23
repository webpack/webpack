import { a } from "./a";
import { b } from "./b";

it("should build a module a needBuild tap asks for once", () => {
	expect(a).toBe(Number(WATCH_STEP));
	expect(b).toBe(0);
});
