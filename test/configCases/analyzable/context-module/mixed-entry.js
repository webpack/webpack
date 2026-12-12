// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

const load = (name) => import(`./mixed/${name}.js`);

it("should load a candidate either way round", async () => {
	expect((await load("de")).default).toBe("de");
	expect((await load("en")).default).toBe("en");
});

it("should keep the runtime form for the chunk it cannot import", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.children[__INDEX__].outputPath, `${__NAME__}.mjs`),
		"utf8"
	);

	// `de` was split into the chunk carrying the runtime, which is loaded before the
	// loader runs — so the map names only `en` and the id map reaches the other.
	// The minimizer renames the map, so find it by its first `id: () => import(` entry.
	const importMap = process.env.WEBPACK_TEST_MINIMIZE
		? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
		: /\bchunkImports = \{/;
	const start = bundle.search(importMap);

	expect(start).not.toBe(-1);
	const region = bundle.slice(start, bundle.indexOf("}", start));

	expect(region.split("import(")).toHaveLength(2);
	expect(bundle).toContain(`import("./${__NAME__}-mixed_en_js.mjs")`);
	expect(region).not.toContain(`${__NAME__}.mjs`);
	// One loader still asks for it, so the runtime module has to ship.
	// The minimizer mangles runtime names and folds these needles into literals.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(bundle).toContain(`${"__webpack_require__"}.e =`);
	}
});
