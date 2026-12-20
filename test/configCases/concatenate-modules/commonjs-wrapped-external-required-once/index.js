import { value } from "./shared.js";
import { label } from "./label.js";
import { format } from "./format.js";
import { load } from "./loader.js";
import counter from "./counter.js";

it("should require a module outside the concatenation only once", () => {
	for (let i = 0; i < 3; i++) {
		expect(value).toBe(42);
		expect(label()).toBe(42);
		expect(format()).toBe(42);
	}
	expect(counter.evaluations).toBe(1);
});

it("should run the module again at each explicit require() call", () => {
	const before = counter.evaluations;
	load();
	load();
	expect(counter.evaluations).toBe(before + 2);
});
