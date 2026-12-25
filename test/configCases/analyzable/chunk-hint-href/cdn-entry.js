// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

// Reassigned once, unconditionally, to a value carrying a scheme: a url read against
// the bundle names the same file as `.p` read against the document.
__webpack_public_path__ = "https://cdn.runtime.example.com/";

// Referenced, never loaded: the baked url names a host no test serves, and the
// assertion only reads the generated source.
const load = () =>
	import(/* webpackChunkName: "a", webpackPrefetch: true */ "./a.js");

it("should bake the reassigned value into the url", () => {
	expect(typeof load).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.children[__INDEX__].outputPath, `${__NAME__}.mjs`),
		"utf8"
	);

	// A pattern, not a needle: the minimizer may requote, and folds a needle into a
	// literal that would match itself.
	expect(bundle).toMatch(
		new RegExp(
			`new URL\\(["'\`]https://cdn\\.runtime\\.example\\.com/${__NAME__}-a\\.mjs`
		)
	);
});
