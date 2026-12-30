import generated from "./generated.txt";
import { value } from "./value";

it("should run what a loader imports with the current modules", () => {
	const [run, own] = {
		0: ["run value leaf0", "value leaf0"],
		1: ["run value leaf0", "value leaf0"],
		2: ["run value leaf0", "value leaf0"],
		3: ["run value leaf3", "value leaf3"],
		4: ["run value", "value"],
		5: ["run again value", "value"]
	}[WATCH_STEP];
	expect(generated).toBe(run);
	expect(value).toBe(own);
});
