import state from "./state";

it("should run a module shared with another entry once", () => {
	expect(state.runs).toBe(1);
});
