import value from "./loader!";
import extra from "./extra";

const expected = { 0: "a-0", 1: "b-1", 2: "b-2", 3: "b-2" };

// Step 1 swaps the file the loader reads without changing the module graph,
// so step 2 only rebuilds when the new file is watched.
it("should watch the files a rebuilt module now depends on", () => {
	expect(value).toBe(expected[WATCH_STEP]);
	expect(extra).toBe("extra");
});
