import { value } from "./value";

it("should read the edited value", () => {
	expect(value).toBe(WATCH_STEP === "0" ? 1 : 2);
});
