import os from "node:os";

// `big.js` grows in its own chunk, which moves `node:fs` in the lazy group only.
it("should keep the name of a chunk whose module external moved", () => {
	expect(typeof os).toBe("object");
	const name = STATS_JSON.assets
		.map((asset) => asset.name)
		.find((name) => name.startsWith("lazy_js."));
	expect(name).toBeDefined();
	if (WATCH_STEP === "0") STATE.lazy = name;
	else expect(name).toBe(STATE.lazy);
	return import("./lazy.js");
});
