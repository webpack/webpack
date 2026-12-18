import fs from "fs";
import path from "path";
import other from "./other";

const load = () => import(/* webpackChunkName: "deep" */ "./deep");

it("should rename a chunk whose baked compilation hash changed", () => {
	expect(typeof load).toBe("function");
	expect(other).toBe(`v${WATCH_STEP}`);
	const name = STATS_JSON.assets
		.map((asset) => asset.name)
		.find((name) => name.startsWith("deep."));
	const source = fs.readFileSync(path.join(STATS_JSON.outputPath, name), "utf8");
	expect(source).toContain(`/cdn/${STATS_JSON.hash}/asset.txt`);
	if (WATCH_STEP === "0") {
		STATE.deep = { name, hash: STATS_JSON.hash };
	} else {
		expect(STATS_JSON.hash).not.toBe(STATE.deep.hash);
		expect(name).not.toBe(STATE.deep.name);
	}
});
