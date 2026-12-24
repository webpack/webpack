import { x } from "./x";

it("should report no error of an importer no entry reaches", () => {
	expect(x).toBe(WATCH_STEP === "0" ? 1 : undefined);
});
