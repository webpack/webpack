import { value } from "./a";

it("should run the entries the function returns", () => {
	expect(value).toBe(`a${WATCH_STEP}`);
});
