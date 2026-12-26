import fs from "fs";
import { load } from "./shared";

it("should load the shared import() as its entry's chunking allows", async () => {
	expect((await load()).default).toBe(42);
	const source = fs.readFileSync(__filename, "utf-8");
	// a pattern that never matches its own text, which this bundle holds too
	expect(/ASYNC_MODULE[_]MARKER/.test(source)).toBe(__filename.endsWith("no-async-chunks.js"));
});
