import generated from "./generated.txt";
import { value } from "./value";

it("should keep the graph when the loader does not run", () => {
	const [run, own] = {
		0: ["value0", "value0 leaf"],
		1: ["value0", "value0 leaf"],
		2: ["value2", "value2 leaf"],
		3: ["value2", "value2 other"]
	}[WATCH_STEP];
	expect(generated).toBe(run);
	expect(value).toBe(own);
});
