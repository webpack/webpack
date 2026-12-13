const fs = __non_webpack_require__("fs");

// Build-time only: creates an async chunk (hence chunk-loading runtime) without
// executing the import at runtime.
// eslint-disable-next-line no-unused-vars
function load() {
	return import("./chunk.js");
}

const bundle = __filename.split(/[\\/]/).pop();

it(`should emit logical assignment in the chunk-loading runtime (${bundle})`, () => {
	// The chunk-loading runtime lines that go through `runtimeTemplate.assignOr`:
	// the `installedChunks` HMR-state init and the `chunkLoadingGlobal` init.
	const source = fs.readFileSync(__filename, "utf-8");
	// a minimizer renames the runtime and joins its lines, so there match the
	// assignments, and the snapshot holds the unminified lines
	if (__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		expect(source).toMatch(/\.hmrS_\w+\s*\|\|=\s*\{/);
		expect(
			/self(?:\.webpackChunk|\[["'`]webpackChunk["'`]\])\s*\|\|=/.test(source)
		).toBe(bundle === "bundle3.js");
		return;
	}
	const lines = source
		.split("\n")
		.map(line => line.replace(/^\/\*+\/\s*/, "").trim())
		.filter(line => /^\w+ (installedChunks|chunkLoadingGlobal) =/.test(line));

	expect(lines).toMatchSnapshot();
});
