import { keys } from "./strict.mjs";

it("should read the exports type the target has in this step", () => {
	expect(keys).toEqual(WATCH_STEP === "1" ? ["default"] : ["default", "named"]);
});
