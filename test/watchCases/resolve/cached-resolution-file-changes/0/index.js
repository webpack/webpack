import shadowed from "./shadowed";
import fallback from "./fallback";
import pkg from "./pkg";

// this file stays the same, so its requests keep their cached resolutions
const expected = {
	0: ["directory", "file", "a"],
	1: ["file", "file", "b"],
	2: ["file", "directory", "b"],
	3: ["changed file", "directory", "b"]
};

it("should resolve again when a file a resolution read changes", () => {
	expect([shadowed, fallback, pkg]).toEqual(expected[WATCH_STEP]);
});
