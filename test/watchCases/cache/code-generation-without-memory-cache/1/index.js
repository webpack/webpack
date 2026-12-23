import { value } from "./dep";

it("should read the unchanged module from the cache on a rebuild", () => {
	expect(value).toBe("dep");
	expect(WATCH_STEP).toBe("1");
});
