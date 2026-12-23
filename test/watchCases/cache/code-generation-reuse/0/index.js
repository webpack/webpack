import { value } from "./unchanged";
import { step } from "./changed";

it("should keep the unchanged module's generated code across rebuilds", () => {
	expect(value).toBe("unchanged");
	expect(step).toBe(WATCH_STEP);
});
