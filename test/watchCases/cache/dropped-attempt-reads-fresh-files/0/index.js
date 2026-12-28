import { value } from "./entry";

it("should read files that changed while unwatched", () => {
	expect(value).toEqual(
		{ 0: "initial", 1: "dropped", 2: "still dropped", 3: ["new", "created"] }[
			WATCH_STEP
		]
	);
});
