import "./page.html";
import "./other.html";

it("should emit only the entries the pages reference", () => {
	const names = STATS_JSON.assets
		.map((asset) => asset.name)
		.filter((name) => !/^(bundle\.js|.*\.html)$/.test(name))
		.sort();
	expect(names).toEqual(
		WATCH_STEP === "1" ? ["first.js", "second.js"] : ["first.js", "second.js", "second1.js"]
	);
});
