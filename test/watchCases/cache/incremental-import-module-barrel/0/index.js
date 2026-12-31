import generated from "./generated.txt";
import { value } from "./value";

it("should not keep what a loader ran against a barrel that defers an export", () => {
	const [run, own] = {
		0: ["run a", "b"],
		1: ["run c", "b"],
		2: ["run c", "b"]
	}[WATCH_STEP];
	expect(generated).toBe(run);
	expect(value).toBe(own);
});
