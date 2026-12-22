import { name } from "./pkg";
import { state } from "./state.js";

it("should run a module listed in sideEffects when its only used export is inlined", () => {
	expect(name).toBe("app");
	expect(state.setupRan).toBe(true);
});
