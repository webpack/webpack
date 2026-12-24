import { a } from "./a";
import { b } from "./b";

it("should keep reusing the graph with compact resolution records", () => {
	expect(a).toBe(Number(WATCH_STEP));
	expect(b).toBe("b");
});
