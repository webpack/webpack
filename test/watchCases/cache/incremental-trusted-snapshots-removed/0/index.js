import { exists } from "./b";
import { x } from "./x";

it("should check the snapshots that track a removed file", () => {
	expect(x).toBe(0);
	expect(exists).toBe(true);
});
