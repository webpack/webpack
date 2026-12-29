import { count, increment } from "library";
import state from "./state";

it("should run a module shared with another entry once", () => {
	expect(state.runs).toBe(1);
});

it("should keep the exports of a library entry live", () => {
	expect(count).toBe(1);
	increment();
	expect(count).toBe(2);
});
