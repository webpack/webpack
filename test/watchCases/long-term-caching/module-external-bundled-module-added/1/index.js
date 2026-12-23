import "./extra.js";
import os from "node:os";

// A bundled module added ahead of the externals leaves their chunk's hash alone.
it("should keep the name of a chunk importing a module external", () => {
	expect(typeof os).toBe("object");
	const name = STATS_JSON.assets
		.map((asset) => asset.name)
		.find((name) => name.startsWith("lazy_js."));
	expect(name).toBeDefined();
	if (WATCH_STEP === "0") STATE.lazy = name;
	else expect(name).toBe(STATE.lazy);
	return import("./lazy.js");
});
