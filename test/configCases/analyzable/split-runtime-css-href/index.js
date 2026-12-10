// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

import "./initial.css";

it("should load the stylesheet the baked url names", async () => {
	await import("./lazy.css");

	// The neutral runtime guards the DOM, so the stylesheet only lands where there is one.
	if (typeof document !== "undefined") {
		expect(getComputedStyle(document.body).getPropertyValue("background")).toBe(
			"red"
		);
	}
});

it("should bake both stylesheet urls into the runtime chunk", () => {
	const dir = __STATS__.outputPath;
	const runtime = __STATS__.assets.find((asset) =>
		asset.name.startsWith("runtime.")
	).name;
	const css = (prefix) =>
		__STATS__.assets.find(
			(asset) => asset.name.startsWith(prefix) && asset.name.endsWith(".css")
		).name;
	const source = fs.readFileSync(path.join(dir, runtime), "utf8");

	// The minimizer renames the map and may requote, so it is found by its first
	// `id: () => new URL(` entry there.
	const map = (
		process.env.WEBPACK_TEST_MINIMIZE
			? /[\w$]=\{(?:"[^"]*"|[\w$]+):\(\)=>new URL\([^}]*\}/
			: /cssUrls = \{[^}]*\}/
	).exec(source);
	const quoted = (name) =>
		new RegExp(`["'\`]\\./${name.replace(/\./g, "\\.")}["'\`]`);
	expect(map).not.toBe(null);
	expect(map[0]).toMatch(quoted(css("lazy_css.")));
	expect(map[0]).toMatch(quoted(css("main.")));
	// Nothing reads the id-keyed lookup any more, so it does not ship.
	// The minimizer mangles runtime names and folds these needles into literals.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source).not.toContain(`${"__webpack_require__"}.k(`);
	}
});
