import generated from "./generated.txt";
import { value } from "./value";

it("should run a loader again that handled the error of a replaced build", () => {
	expect(generated).toBe({ 0: "run a", 1: "run c", 2: "run c" }[WATCH_STEP]);
	expect(value).toBe("b");
});
