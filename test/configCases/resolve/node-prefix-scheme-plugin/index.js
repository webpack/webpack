import fs from "node:fs";
import path from "node:path";

it("prefers a node: alias over a node: scheme plugin", () => {
	expect(fs).toBe("fs-alias");
});

it("leaves an unmapped node: request to the scheme plugin", () => {
	expect(path).toBe("path-virtual");
});
