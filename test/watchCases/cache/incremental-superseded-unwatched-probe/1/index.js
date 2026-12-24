import data from "./data";
import x from "./lib/x";

it("should resolve again a request whose probed path appeared in a superseded build", () => {
	expect(data).toBe("1");
	expect(x).toBe("x");
	// no build after the superseded one emitted the old target
	expect(WATCH_EVENTS.staleBuilds).toBe(0);
	expect(WATCH_EVENTS.reasons).toEqual({
		1: "the previous build was superseded before its files were watched"
	});
});
