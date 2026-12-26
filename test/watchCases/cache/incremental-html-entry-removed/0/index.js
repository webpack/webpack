import "./page.html";

it("should emit only the scripts the html page references", () => {
	const scripts = STATS_JSON.assets
		.map((asset) => asset.name)
		.filter((name) => /^(first|second)\.js$/.test(name))
		.sort();
	expect(scripts).toEqual(
		WATCH_STEP === "1" ? ["first.js"] : ["first.js", "second.js"]
	);
});
