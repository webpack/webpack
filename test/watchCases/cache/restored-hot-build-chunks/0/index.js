const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

if (module.hot) module.hot.accept("./a.js");

// An ES module's `accept` is printed with a callback of its own.
export {};

it("should load every chunk of a group after a hot build filled the cache", async () => {
	const { default: value } = await import("./a.js");
	expect(value).toBe(42);
	const source = fs.readFileSync(
		path.join(STATS_JSON.outputPath, "bundle.js"),
		"utf8"
	);
	const accepts = /module\.hot\.accept\((?:\/\*.*?\*\/ ?)?\d+, /.test(source);
	expect(accepts).toBe(WATCH_STEP === "1");
});
