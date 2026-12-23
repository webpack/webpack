import { value } from "./dep";

it("should generate the module on the first build", () => {
	expect(value).toBe("dep");
	expect(WATCH_STEP).toBe("0");
});
