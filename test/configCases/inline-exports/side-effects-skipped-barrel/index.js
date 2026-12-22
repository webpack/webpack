import { name } from "./pkg";

it("should run a module listed in sideEffects when its only used export is inlined", () => {
	expect(name).toBe("app");
	expect(globalThis.inlineExportsSetupRan).toBe(true);
});
