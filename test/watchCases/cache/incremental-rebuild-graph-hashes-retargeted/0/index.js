import x from "./x";
import y from "./y";
import value from "./c";

it("should read the module a plugin retargeted the import to", () => {
	expect(value).toBe(`a-${WATCH_STEP}`);
	expect(x).toBe(WATCH_STEP === "1" ? "y" : "x");
	expect(y).toBe("y");
});
