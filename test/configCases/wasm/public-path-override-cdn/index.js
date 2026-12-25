// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`): a web
// build cannot resolve them.

__webpack_public_path__ = "https://cdn.runtime.example.com/";

// Referenced, never loaded: the baked url names a host no test serves, and the
// assertion only reads the generated source.
const load = () => import("./module");

it("should bake the reassigned public path into the binary url", () => {
	expect(typeof load).toBe("function");

	const chunk = fs.readFileSync(
		path.join(__STATS__.outputPath, "module_js.bundle0.mjs"),
		"utf8"
	);
	// A pattern, not a needle: the fixture's own source ships in this bundle.
	expect(chunk).toMatch(
		/new URL\(["'`]https:\/\/cdn\.runtime\.example\.com\/[\w-]+\.wasm/
	);
	expect(chunk).not.toMatch(/new URL\(["'`]\.\/[\w-]+\.wasm/);
});
