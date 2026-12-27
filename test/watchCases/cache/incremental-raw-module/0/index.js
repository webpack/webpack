import value from "./value";
import fs from "fs";

it("should keep the ignored module while the graph is reused", () => {
	expect(value).toBe(Number(WATCH_STEP));
	expect(fs).toEqual({});
});
