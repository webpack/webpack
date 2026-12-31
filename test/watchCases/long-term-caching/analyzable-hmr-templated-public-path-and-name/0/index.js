const fs = require("fs");
const path = require("path");

require("./value");

// Never loaded: the public path names a place nothing serves here. What it spells is
// what this case reads.
const load = () => import(/* webpackChunkName: "lazy" */ "./lazy");

/**
 * What the map spells for the lazy chunk. Read off the import itself, not off the
 * public path the runtime carries beside it, which every update ships anyway.
 * @param {string} code the code holding the map
 * @returns {string | null} the specifier, or `null` where there is no map
 */
const specifierIn = (code) => {
	const match = /import\("(\/assets\/[^"]+)"\)/.exec(code);
	return match === null ? null : match[1];
};

it("should bake the public path into the runtime under hmr", () => {
	const bundle = fs.readFileSync(
		path.join(STATS_JSON.outputPath, "bundle.mjs"),
		"utf8"
	);
	expect(bundle).toContain(`${"chunkImports"} =`);
	expect(specifierIn(bundle)).toMatch(
		new RegExp(`^/assets/${STATS_JSON.hash}/lazy\\.${STATS_JSON.hash}\\.mjs$`)
	);
	expect(typeof load).toBe("function");
});

it("should ship the public path and the name this build resolved", () => {
	if (WATCH_STEP === "0") return;
	const asset = STATS_JSON.assets.find((one) =>
		/^bundle\..*\.hot-update\.mjs$/.test(one.name)
	);
	expect(asset).toBeDefined();
	const update = fs.readFileSync(
		path.join(STATS_JSON.outputPath, asset.name),
		"utf8"
	);
	const bundle = fs.readFileSync(
		path.join(STATS_JSON.outputPath, "bundle.mjs"),
		"utf8"
	);
	expect(specifierIn(update)).toBe(specifierIn(bundle));
});
