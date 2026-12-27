import * as ns from "./reexport";

// What `./a` provides in each step, read through a module that never changes
const expected = [["x"], ["x", "y"], ["y"], ["x", "y", "z"]][WATCH_STEP];

it("should provide the exports of the current step", () => {
	expect(Object.keys(ns).sort()).toEqual(expected);
	for (const key of expected) expect(ns[key]).toBe(`${key}${WATCH_STEP}`);
	expect("x" in ns).toBe(expected.includes("x"));
});
