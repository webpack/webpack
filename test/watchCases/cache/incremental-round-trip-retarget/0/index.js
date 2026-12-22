import a from "./a";
import b from "./b";

it("should read the module the import points back to", () => {
	expect(a).toBe(WATCH_STEP === "0" ? "a 0" : "a 1");
	expect(b).toBe("b");
});
