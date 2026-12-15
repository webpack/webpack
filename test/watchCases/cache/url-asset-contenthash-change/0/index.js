import fs from "fs";
import path from "path";

// A stale url still names a file an earlier step emitted, so reading it back
// catches a consumer restored from the cache with the previous content hash.
it("should point a cached consumer at the current content hash", () => {
	const url = new URL("./data.txt", import.meta.url);
	const file = path.join(STATS_JSON.children[0].outputPath, path.basename(url.pathname));
	expect(fs.readFileSync(file, "utf8").trim()).toBe(`content-${WATCH_STEP}`);
});
