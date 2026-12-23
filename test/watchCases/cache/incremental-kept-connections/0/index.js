import { a } from "./a";
import { b } from "./b";

it("should keep the graph's modules and issuers when an edit keeps the imports", () => {
	expect(a).toBe(Number(WATCH_STEP));
	expect(b).toBe(0);
});
