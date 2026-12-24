import "./t.mjs";

it("should re-export what the target resolves to after a removal", () => {
	expect(Object.keys(require("./star")).sort()).toEqual(
		WATCH_STEP === "0" ? ["own", "x"] : ["own", "y"]
	);
});
