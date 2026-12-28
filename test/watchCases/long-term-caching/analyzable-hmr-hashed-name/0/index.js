const fs = require("fs");
const path = require("path");

require("./value");

const load = () => import(/* webpackChunkName: "lazy" */ "./lazy");

/**
 * The asset this build named the lazy chunk.
 * @returns {string} its file name
 */
const lazyName = () => {
	const asset = STATS_JSON.assets.find((one) =>
		/^lazy\.[0-9a-f]+\.mjs$/.test(one.name)
	);
	expect(asset).toBeDefined();
	return asset.name;
};

/**
 * What the runtime chunk's own hot update ships, where this rebuild shipped one.
 * @returns {string | null} its code, or `null` where there is none
 */
const runtimeUpdate = () => {
	const asset = STATS_JSON.assets.find((one) =>
		/^bundle\..*\.hot-update\.mjs$/.test(one.name)
	);
	return asset === undefined
		? null
		: fs.readFileSync(path.join(STATS_JSON.outputPath, asset.name), "utf8");
};

it("should bake the chunk name into the runtime under hmr", () => {
	const bundle = fs.readFileSync(
		path.join(STATS_JSON.outputPath, "bundle.mjs"),
		"utf8"
	);
	expect(bundle).toContain(`${"chunkImports"} =`);
	expect(bundle).toContain(lazyName());
});

it("should ship the name this build gives the chunk", () => {
	if (WATCH_STEP === "0") return;
	const update = runtimeUpdate();
	expect(update).not.toBeNull();
	expect(update).toContain(lazyName());
});

it("should reach the chunk that exists now", async () => {
	expect((await load()).value).toBe({ 0: "zero", 1: "one", 2: "two" }[WATCH_STEP]);
});
