import data from "./data";
import x from "./lib/x";

it("should not reuse a build an `afterDone` tap superseded before its watcher started", () => {
	expect(data).toBe("1");
	expect(x).toBe("x");
	expect(WATCH_EVENTS.reasons).toEqual({
		1: "the previous build was superseded before its files were watched",
		2: "the previous build was superseded before its files were watched"
	});
});
