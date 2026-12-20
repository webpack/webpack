import "./pkg";
import value from "./changing";

const isBuilt = STATS_JSON.modules.some((module) =>
	module.name.endsWith("pkg/index.js")
);

it("should build a bare-imported side-effect-free module only while a name is imported", () => {
	expect(value).toBe(WATCH_STEP === "1" ? "b" : "none");
	expect(isBuilt).toBe(WATCH_STEP === "1");
});
