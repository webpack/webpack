import { VALUE } from "./env";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

// Without concatenation the literal comes from RuntimeTemplate rather than
// from ConcatenatedModule, a separate renderer with its own cache path.
it("should refresh a restored module's inlined literal when modules are not concatenated", () => {
	const expected = Number(WATCH_STEP) + 10;
	expect(VALUE).toBe(expected);
	const source = fs.readFileSync(
		path.join(STATS_JSON.outputPath, "bundle.js"),
		"utf8"
	);
	expect(source).toContain(`inlined export .VALUE */${expected}`);
	// A fresh compiler takes the entry from the restored disk cache
	const entry = STATS_JSON.modules.find((m) => m.name === "./index.js");
	expect(entry.built).toBe(WATCH_STEP === "0");
});
