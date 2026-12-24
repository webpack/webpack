import { exists } from "./b";

it("should check the snapshots that track a removed file", () => {
	expect(exists).toBe(false);
});
