import fs from "fs";
import path from "path";

it("marks a node: alias used by the bare built-in", () => {
	expect(fs).toBe(1);
	expect(path).toBe(1);
});
