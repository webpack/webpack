import { wrapper } from "./barrel.mjs";
import { flaggedNamespace, namespace } from "./lib.js";

it("should report a missing export of a namespace that CommonJS modules pass on", () => {
	expect(namespace.port).toBe(80);
	expect(namespace.missing).toBeUndefined();
	expect(wrapper.default.missing).toBeUndefined();
});

it("should report it for a namespace that re-exports an __esModule flag", () => {
	expect(flaggedNamespace.port).toBe(80);
	expect(flaggedNamespace.missing).toBeUndefined();
});
