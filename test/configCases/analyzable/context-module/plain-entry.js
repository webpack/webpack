// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

const load = (name) => import(`./locales/${name}.js`);

it("should load every candidate of the context", async () => {
	expect((await load("de")).default).toBe("de");
	expect((await load("en")).default).toBe("en");
});

it("should write a static import next to each request", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.children[__INDEX__].outputPath, `${__NAME__}.mjs`),
		"utf8"
	);

	// One entry per candidate, all of them in the loader's map.
	// The minimizer renames the map, so find it by its first `id: () => import(` entry.
	const importMap = process.env.WEBPACK_TEST_MINIMIZE
		? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>import\(/
		: /\bchunkImports = \{/;
	const start = bundle.search(importMap);

	expect(start).not.toBe(-1);
	const region = bundle.slice(start, bundle.indexOf("}", start));

	expect(region.split("import(")).toHaveLength(3);
	expect(bundle).toContain(`import("./${__NAME__}-locales_de_js.mjs")`);
	expect(bundle).toContain(`import("./${__NAME__}-locales_en_js.mjs")`);
	// A single chunk per request needs no `Promise.all` around it.
	// The minimizer mangles runtime names and folds these needles into literals.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(bundle).toContain(`return ${"__webpack_require__"}.e(ids[1][0])`);
		expect(bundle).toContain(`${"__webpack_require__"}.e =`);
	}
});
