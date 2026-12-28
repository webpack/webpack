import { first, second } from "./lib/values";
import { first as otherFirst } from "./lib/other";
import { picked, swapped } from "./lib";
import { forwarded } from "./forward";

it("should read what the skipped re-export names now", () => {
	const values = {
		0: ["second", "first"],
		1: ["first", "second"],
		2: ["other first", "first"],
		3: ["second", "first"]
	}[WATCH_STEP];
	expect(first()).toBe("first");
	expect(second()).toBe("second");
	expect(otherFirst()).toBe("other first");
	expect(picked()).toBe(values[0]);
	expect(swapped()).toBe(values[1]);
	expect(forwarded()).toBe(values[0]);
});
