import { sharedValue } from "./shared";

it("should find the module of the other entry once it is imported", () => {
	expect(WATCH_STEP).toBe("1");
	expect(sharedValue).toBe("shared");
});
