// `fs` and `path` come from the runner (`moduleScope` in `test.config.js`):
// bundling them would make this universal build warn.

export const asset = new URL("./thing.txt", import.meta.url);
export const hinted = new URL(/* webpackPreload: true */ "./hint.png", import.meta.url);

it("should load the hinted chunks and the stylesheet", async () => {
	const [lazy, pre] = await Promise.all([
		import(/* webpackChunkName: "lazy", webpackPrefetch: true */ "./lazy.js"),
		import(/* webpackChunkName: "pre", webpackPreload: true */ "./pre.js"),
		import("./style.css")
	]);

	expect(lazy.default).toBe("lazy");
	expect(pre.default).toBe("pre");
});

it("should write every url out when no devtool wraps a module", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.children[__INDEX__].outputPath, `${__NAME__}.mjs`),
		"utf8"
	);

	// The runtime module maps, and the asset url a module holds.
	// The minimizer renames both maps, so only unminified names them.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(bundle).toContain(`${"chunk"}Urls = {`);
		expect(bundle).toContain(`${"css"}Urls = {`);
	}
	expect(bundle).toMatch(
		new RegExp(`["'\`]\\./${__NAME__}-thing\\.txt["'\`],\\s*import\\.meta\\.url\\)`)
	);
});
