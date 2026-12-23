import { a } from "./a";
import { b } from "./b";
import { kept } from "./kept";

it("should rebuild every changed file in one build", () => {
	const step = Number(WATCH_STEP);
	expect(a).toBe(`a${step}c${step}`);
	expect(b).toBe(`b${step}`);
	expect(kept).toBe(`kept-b${step}`);
	return import("./lazy").then(({ lazy }) => {
		expect(lazy).toBe(step === 3 ? "lazy3" : "lazy0");
	});
});
