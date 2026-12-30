const fs = require("fs");
const path = require("path");

it("should change the compilation hash when only a copied file changes", () => {
	const copiedAsset = STATS_JSON.assets.find((asset) =>
		asset.name.startsWith("copied/data.")
	);
	if (!copiedAsset) throw new Error("Expected the copied asset");
	expect(copiedAsset.name).toBe(`copied/data.${STATS_JSON.hash}.txt`);
	const copied = fs.readFileSync(
		path.resolve(STATS_JSON.outputPath, copiedAsset.name),
		"utf-8"
	).trim();

	expect(copied).toBe(WATCH_STEP === "0" ? "first" : "second");
	if (WATCH_STEP === "0") {
		STATE.hash = STATS_JSON.hash;
	} else {
		expect(STATS_JSON.hash).not.toBe(STATE.hash);
		delete STATE.hash;
	}
});
