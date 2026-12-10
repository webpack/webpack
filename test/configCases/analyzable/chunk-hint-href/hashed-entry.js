// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

it("should hint at every child and load them", async () => {
	const a = await import(
		/* webpackChunkName: "a", webpackPrefetch: true */ "./a.js"
	);

	expect(a.default).toBe("a");
});

it("should fill the reserved names in once the hashes exist", () => {
	const outputPath = __STATS__.children[__INDEX__].outputPath;
	const bundle = fs.readFileSync(
		path.join(outputPath, `${__NAME__}.mjs`),
		"utf8"
	);
	const emitted = fs.readdirSync(outputPath);

	// The minimizer renames the map, so only unminified names it.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(bundle).toContain("link.href = chunkUrls[chunkId]();");
	}

	// Every config shares this directory, so each name has to be this one's shape as
	// well as a file that exists — a stand-in never filled in is neither.
	const baked = [...bundle.matchAll(/new URL\(["'`]\.\/([^"'`]+\.mjs)["'`]/g)];

	expect(baked).toHaveLength(3);

	for (const [, name] of baked) {
		expect(name).toMatch(/^hashed-(?:a|b|shared)\.[\da-f]+\.mjs$/);
		expect(emitted).toContain(name);
	}
});
