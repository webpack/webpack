import { counter } from "./counter.js";
import defer * as ns from "./dep.js";

it("evaluates the deferred module on the `in` operator", () => {
	expect(counter.evaluations).toBe(0);
	expect("exported" in ns).toBe(true);
	expect(counter.evaluations).toBe(1);
	expect("missing" in ns).toBe(false);
});
