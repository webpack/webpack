import fs from "fs";
import { load } from "./shared";

it("should load the shared import() as its entry's chunking allows", async () => {
	expect((await load()).default).toBe(42);
	const source = fs.readFileSync(__filename, "utf-8");
	if (__filename.endsWith("no-async-chunks.js")) {
		expect(source).toContain("This is the" + " async module");
	} else {
		expect(source).not.toContain("This is the" + " async module");
	}
});
