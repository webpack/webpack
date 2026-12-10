// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

const load = (name) => import(`./theme/${name}.css`);

it("should load a candidate whose chunk carries more than javascript", async () => {
	await load("dark");
	await load("light");

	const dir = __STATS__.children[__INDEX__].outputPath;

	// The stylesheet the imported chunk pulls in has to be emitted beside it.
	expect(fs.existsSync(path.join(dir, `${__NAME__}-theme_dark_css.css`))).toBe(
		true
	);
});

it("should keep dispatching the other chunk loading handlers", () => {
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
	// The css of the chunk rides on its own handler, which `.e` dispatches too.
	// The minimizer mangles runtime names and folds these needles into literals.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(bundle).toContain(`${"__webpack_require__"}.f.css =`);
		expect(bundle).toContain(`Object.keys(${"__webpack_require__"}.f).reduce(`);
	}
});
