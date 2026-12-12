// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

const load = (name) => import(`./fake/${name}.js`);

it("should load candidates of either exports type", async () => {
	expect((await load("esm")).default).toBe("esm");
	expect((await load("cjs")).default).toBe("cjs");
});

it("should keep the loaders behind the fake-map slot", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.children[__INDEX__].outputPath, `${__NAME__}.mjs`),
		"utf8"
	);

	// The minimizer renames the map, so find it by its first `id: () => import(` entry.
	const importMap = process.env.WEBPACK_TEST_MINIMIZE
		? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
		: /\bchunkImports = \{/;
	const start = bundle.search(importMap);

	expect(start).not.toBe(-1);
	const region = bundle.slice(start, bundle.indexOf("}", start));

	expect(region.split("import(")).toHaveLength(3);
	// The exports type sits at 1, so the loaders moved one along.
	expect(bundle).toContain("return ids[2][0]()");
	// The minimizer mangles runtime names and folds these needles into literals.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(bundle).toContain(`${"__webpack_require__"}.e =`);
	}
});
