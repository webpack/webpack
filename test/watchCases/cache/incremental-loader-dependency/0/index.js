import { data } from "./data";

it("should rebuild the module whose loader read a changed file", () => {
	expect(data).toBe(
		{ 0: "zero", 1: "one", 2: "default", 3: "three" }[WATCH_STEP]
	);
});
