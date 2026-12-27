const picked = require("./picked");

it("should resolve the import of a rebuilt entry once", () => {
	expect(picked).toBe("picked");
	expect(WATCH_STEP).toBe("0");
});
