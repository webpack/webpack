import url from "./shared.txt";
import "./assign";

it("should bake the value this build settled on", () => {
	const host = WATCH_STEP === "0" ? "first" : "second";

	expect(url).toBe(`https://cdn-${host}.example.com/shared.txt`);
});

it("should not rebuild the asset it reads", () => {
	const asset = STATS_JSON.modules.find(
		(module) => module.name === "./shared.txt"
	);

	expect(asset.built).toBe(WATCH_STEP === "0");
});
