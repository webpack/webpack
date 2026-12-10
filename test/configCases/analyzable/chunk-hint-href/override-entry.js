// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

// Reassigned here, so where a chunk sits is only known once this runs.
__webpack_public_path__ = "./";

it("should still hint through the runtime form", async () => {
	const a = await import(
		/* webpackChunkName: "a", webpackPrefetch: true */ "./a.js"
	);

	expect(a.default).toBe("a");
});

it("should keep what builds the url when no literal can name it", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.children[__INDEX__].outputPath, `${__NAME__}.mjs`),
		"utf8"
	);

	// A pattern, not a needle: the minimizer may requote, and folds a needle into a
	// literal that would match itself.
	expect(bundle).not.toMatch(
		new RegExp(`new URL\\(["'\`]\\./${__NAME__}-a\\.mjs`)
	);
	// The hint still reaches for both, so both have to ship. The minimizer mangles
	// the runtime names this spells.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(bundle).toContain(
			`link.href = ${"__webpack_require__"}.p + ${"__webpack_require__"}.u(chunkId);`
		);
	}
});
