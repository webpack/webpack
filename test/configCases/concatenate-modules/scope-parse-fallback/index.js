import { a, seen as seenA } from "./a";
import { run, seen } from "./b";

it("renames names a plugin's block declares, read from a parse of the module", () => {
	expect(run()).toBe("b");
	expect(a).toBe("a");
	expect(seenA).toBe("a");
	expect(seen).toEqual([2]);
});
