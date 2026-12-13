import fs from "fs";
import { load } from "./shared";

it("should load the shared import() as its entry's chunking allows", async () => {
	expect((await load()).default).toBe(42);
	const source = fs.readFileSync(__filename, "utf-8");
	// joined in a call: a minimizer folds a constant concatenation into one literal
	const needle = (...parts) => parts.join("");
	const marker = needle("ASYNC_", "MODULE_MARKER");
	expect(source.includes(marker)).toBe(__filename.endsWith("no-async-chunks.js"));
});
