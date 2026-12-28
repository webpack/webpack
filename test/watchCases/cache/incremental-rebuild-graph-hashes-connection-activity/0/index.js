import value from "./c";
import "./side";

it("should read this step's value through the kept importer", () => {
	expect(value).toBe(`a-${WATCH_STEP}`);
});
