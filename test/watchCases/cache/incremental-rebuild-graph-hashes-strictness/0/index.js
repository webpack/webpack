import { keys } from "./importer.js";

it("should read the target as this step's strictness has it", () => {
	expect(keys).toEqual(WATCH_STEP === "1" ? ["default", "named"] : ["default"]);
});
