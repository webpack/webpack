import value from "./importer";
import "./a";
import "./b";

it("should import the module a plugin retargeted the import to in this build", () => {
	expect(value).toBe(WATCH_STEP === "1" ? "b" : "a");
});
