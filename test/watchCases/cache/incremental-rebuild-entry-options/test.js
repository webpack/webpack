"use strict";

it("should make `main` depend on the entry its options name", () => {
	const main = STATS_JSON.chunks.find(
		(chunk) => chunk.names.indexOf("main") >= 0
	);
	expect(main.parents).toEqual([WATCH_STEP === "0" ? "a" : "b"]);
});
