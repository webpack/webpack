import fs from "fs";
import path from "path";
import asset from "./asset.txt";

it("reads the current asset as a path and a URL after a rebuild", () => {
	const content = WATCH_STEP === "0" ? "first" : "second";
	const url = new URL("./asset.txt", import.meta.url);
	const resolved = import.meta.resolve("./asset.txt");

	expect(asset).toMatch(/^asset%50-/);
	expect(fs.readFileSync(path.join(STATS_JSON.outputPath, asset), "utf8").trim()).toBe(
		content
	);
	expect(url.pathname).toMatch(/\/asset%2550-/);
	expect(fs.readFileSync(url, "utf8").trim()).toBe(content);
	expect(resolved).toBe(url.href);
	const standalone = new URL("./standalone.txt", import.meta.url);
	expect(standalone.pathname).toMatch(/\/standalone%2550-/);
	expect(fs.readFileSync(standalone, "utf8").trim()).toBe(content);
});
