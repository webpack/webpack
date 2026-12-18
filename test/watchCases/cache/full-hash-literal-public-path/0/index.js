import fs from "fs";
import path from "path";
import other from "./other";

it("should rename an entry whose baked compilation hash changed", () => {
	expect(other).toBe(`v${WATCH_STEP}`);
	const name = STATS_JSON.assets
		.map((asset) => asset.name)
		.find((name) => name.startsWith("a."));
	const source = fs.readFileSync(path.join(STATS_JSON.outputPath, name), "utf8");
	expect(source).toContain(`./cdn/${STATS_JSON.hash}/asset.txt`);
	if (WATCH_STEP === "0") {
		STATE.a = { name, hash: STATS_JSON.hash };
	} else {
		expect(STATS_JSON.hash).not.toBe(STATE.a.hash);
		expect(name).not.toBe(STATE.a.name);
	}
});
